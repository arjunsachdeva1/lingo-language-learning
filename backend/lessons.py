from models import SolvedExercise
from database import Base, engine
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import date, timedelta

from database import get_db
from models import (
    User, Lesson, Exercise, UserProgress,
    DailyActivity, Achievement, UserAchievement,
    Skill, Unit
)

router = APIRouter()
Base.metadata.create_all(bind=engine)


class AnswerRequest(BaseModel):
    answer: str | dict[str, str]


def get_learner(db):
    user = db.query(User).filter(User.username == "alex").first()

    if not user:
        raise HTTPException(404, "User not found")

    return user


def check_access(db, user, lesson_id):

    lessons = (
        db.query(Lesson)
        .join(Skill)
        .join(Unit)
        .order_by(Unit.position, Skill.position, Lesson.position)
        .all()
    )

    completed = {
        item.lesson_id
        for item in db.query(UserProgress).filter_by(
            user_id=user.id,
            completed=True
        ).all()
    }

    for lesson in lessons:
        if lesson.id == lesson_id:
            return lesson

        if lesson.id not in completed:
            break

    raise HTTPException(403, "Lesson is locked")


@router.get("/lessons/{lesson_id}")
def get_lesson(lesson_id: int, db: Session = Depends(get_db)):

    user = get_learner(db)
    lesson = check_access(db, user, lesson_id)

    exercises = db.query(Exercise).filter_by(
        lesson_id=lesson.id
    ).order_by(Exercise.position).all()

    return {
        "id": lesson.id,
        "title": lesson.title,
        "hearts": user.hearts,
        "xp_reward": lesson.xp_reward,
        "exercises": [
            {
                "id": exercise.id,
                "type": exercise.type,
                "question": exercise.question,
                "options": exercise.options
            }
            for exercise in exercises
        ]
    }


@router.post("/exercises/{exercise_id}/check")
def check_answer(
    exercise_id: int,
    data: AnswerRequest,
    db: Session = Depends(get_db)
):

    user = get_learner(db)

    if user.hearts <= 0:
        raise HTTPException(400, "Out of hearts")

    exercise = db.get(Exercise, exercise_id)

    if not exercise:
        raise HTTPException(404, "Exercise not found")

    check_access(db, user, exercise.lesson_id)

    if isinstance(exercise.answer, dict):
        correct = data.answer == exercise.answer

    else:
        correct = (
            isinstance(data.answer, str)
            and data.answer.strip().casefold()
            == exercise.answer.strip().casefold()
        )

    if correct:
        solved = db.query(SolvedExercise).filter_by(
            user_id=user.id,
            exercise_id=exercise.id
        ).first()

        if not solved:
            db.add(SolvedExercise(
                user_id=user.id,
                exercise_id=exercise.id
            ))


    else:
        user.hearts = max(0, user.hearts - 1)

    db.commit()

    return {
        "correct": correct,
        "correct_answer": exercise.answer,
        "hearts": user.hearts,
        "out_of_hearts": user.hearts == 0
    }


@router.post("/hearts/refill")
def refill_hearts(db: Session = Depends(get_db)):

    user = get_learner(db)

    user.hearts = 5
    db.commit()

    return {
        "message": "Hearts refilled successfully!",
        "hearts": user.hearts
    }
@router.post("/lessons/{lesson_id}/complete")
def complete_lesson(
    lesson_id: int,
    db: Session = Depends(get_db)
):

    user = get_learner(db)
    lesson = check_access(db, user, lesson_id)

    exercise_ids = [
        exercise.id for exercise in lesson.exercises
    ]

    solved = db.query(SolvedExercise).filter(
        SolvedExercise.user_id == user.id,
        SolvedExercise.exercise_id.in_(exercise_ids)
    )

    if not exercise_ids or solved.count() != len(exercise_ids):
        raise HTTPException(400, "Complete all exercises first")

    if user.hearts <= 0:
        raise HTTPException(400, "Refill your hearts first")

    progress = db.query(UserProgress).filter_by(
        user_id=user.id,
        lesson_id=lesson_id
    ).first()

    if progress and progress.completed:
        reward = 5
    else:
        reward = lesson.xp_reward

        if progress:
            progress.completed = True
        else:
            db.add(UserProgress(
                user_id=user.id,
                lesson_id=lesson_id,
                completed=True
            ))

    user.xp += reward

    today = date.today()
    yesterday = today - timedelta(days=1)

    if user.last_activity != today:

        if user.last_activity == yesterday:
            user.streak += 1
        else:
            user.streak = 1

        user.last_activity = today

    activity = db.query(DailyActivity).filter_by(
        user_id=user.id,
        activity_date=today
    ).first()

    if activity:
        activity.xp_earned += reward
    else:
        activity = DailyActivity(
            user_id=user.id,
            activity_date=today,
            xp_earned=reward
        )
        db.add(activity)

    conditions = {
        "First Steps": True,
        "On Fire": user.streak >= 3,
        "Scholar": user.xp >= 100,
        "Champion": user.xp >= 500,
        "Dedicated": user.streak >= 7
    }

    new_badges = []

    for badge in db.query(Achievement).all():

        if conditions.get(badge.title, False):

            earned = db.query(UserAchievement).filter_by(
                user_id=user.id,
                achievement_id=badge.id
            ).first()

            if not earned:
                db.add(UserAchievement(
                    user_id=user.id,
                    achievement_id=badge.id,
                    earned_on=today
                ))

                new_badges.append(badge.title)

    solved.delete(synchronize_session=False)

    db.commit()

    return {
        "message": "Lesson completed!",
        "xp_earned": reward,
        "total_xp": user.xp,
        "streak": user.streak,
        "hearts": user.hearts,
        "today_xp": activity.xp_earned,
        "daily_goal": user.daily_goal,
        "goal_completed": activity.xp_earned >= user.daily_goal,
        "new_badges": new_badges
    }