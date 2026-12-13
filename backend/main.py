import os
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import date

from database import get_db
from models import (
    User, Unit, Skill, Lesson, Exercise,
    UserProgress, DailyActivity,
    Achievement, UserAchievement
)

app = FastAPI(title="Language Learning API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:3000",
    os.getenv("FRONTEND_URL", "http://127.0.0.1:3000")
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {"message": "Backend is running successfully!"}


@app.get("/profile")
def get_profile(db: Session = Depends(get_db)):

    user = db.query(User).filter(User.username == "alex").first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    activity = db.query(DailyActivity).filter(
        DailyActivity.user_id == user.id,
        DailyActivity.activity_date == date.today()
    ).first()

    completed = db.query(UserProgress).filter(
        UserProgress.user_id == user.id,
        UserProgress.completed == True
    ).count()

    return {
        "id": user.id,
        "name": user.name,
        "username": user.username,
        "xp": user.xp,
        "hearts": user.hearts,
        "streak": user.streak,
        "gems": user.gems,
        "daily_goal": user.daily_goal,
        "today_xp": activity.xp_earned if activity else 0,
        "completed_lessons": completed
    }


@app.get("/path")
def get_learning_path(db: Session = Depends(get_db)):

    user = db.query(User).filter(User.username == "alex").first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    progress = db.query(UserProgress).filter(
        UserProgress.user_id == user.id,
        UserProgress.completed == True
    ).all()

    completed_ids = {item.lesson_id for item in progress}

    units = db.query(Unit).order_by(Unit.position).all()

    result = []
    available_found = False

    for unit in units:

        skills_data = []

        for skill in sorted(unit.skills, key=lambda s: s.position):

            lessons_data = []

            for lesson in sorted(
                skill.lessons, key=lambda l: l.position
            ):

                if lesson.id in completed_ids:
                    status = "completed"

                elif not available_found:
                    status = "available"
                    available_found = True

                else:
                    status = "locked"

                lessons_data.append({
                    "id": lesson.id,
                    "title": lesson.title,
                    "xp_reward": lesson.xp_reward,
                    "status": status
                })

            completed_count = sum(
                1 for lesson in lessons_data
                if lesson["status"] == "completed"
            )

            skills_data.append({
                "id": skill.id,
                "title": skill.title,
                "completed": completed_count,
                "total": len(lessons_data),
                "lessons": lessons_data
            })

        result.append({
            "id": unit.id,
            "title": unit.title,
            "description": unit.description,
            "position": unit.position,
            "skills": skills_data
        })

    return result


@app.get("/leaderboard")
def get_leaderboard(db: Session = Depends(get_db)):

    users = db.query(User).order_by(
        User.xp.desc(), User.id
    ).all()

    return [
        {
            "rank": index,
            "name": user.name,
            "username": user.username,
            "xp": user.xp,
            "is_current_user": user.username == "alex"
        }
        for index, user in enumerate(users, start=1)
    ]


@app.get("/achievements")
def get_achievements(db: Session = Depends(get_db)):

    user = db.query(User).filter(User.username == "alex").first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    earned = db.query(UserAchievement).filter(
        UserAchievement.user_id == user.id
    ).all()

    earned_ids = {item.achievement_id for item in earned}

    badges = db.query(Achievement).all()

    return [
        {
            "id": badge.id,
            "title": badge.title,
            "description": badge.description,
            "icon": badge.icon,
            "earned": badge.id in earned_ids
        }
        for badge in badges
    ]
from lessons import router

app.include_router(router)