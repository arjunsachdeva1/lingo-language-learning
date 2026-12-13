from datetime import date, timedelta
from database import Base, engine, SessionLocal
from models import (
    User, Course, Unit, Skill, Lesson, Exercise,
    UserProgress, DailyActivity, Achievement, UserAchievement
)

Base.metadata.create_all(bind=engine)

db = SessionLocal()


def seed_database():

    if db.query(Course).first():
        print("Database already seeded!")
        return

    course = Course(
        name="Spanish for English Speakers",
        language="Spanish"
    )

    db.add(course)
    db.flush()

    units = [
        {
            "title": "Spanish Basics",
            "description": "Learn greetings and basic words",
            "skills": [
                ("Greetings", [
                    ("Hola", "Hello"),
                    ("Adiós", "Goodbye"),
                    ("Gracias", "Thank you"),
                    ("Buenos días", "Good morning")
                ]),
                ("Basics", [
                    ("Sí", "Yes"),
                    ("No", "No"),
                    ("Por favor", "Please"),
                    ("Agua", "Water")
                ])
            ]
        },
        {
            "title": "Everyday Life",
            "description": "Talk about food and family",
            "skills": [
                ("Food", [
                    ("Pan", "Bread"),
                    ("Leche", "Milk"),
                    ("Manzana", "Apple"),
                    ("Queso", "Cheese")
                ]),
                ("Family", [
                    ("Madre", "Mother"),
                    ("Padre", "Father"),
                    ("Hermano", "Brother"),
                    ("Hermana", "Sister")
                ])
            ]
        },
        {
            "title": "Explore the World",
            "description": "Learn about animals and colors",
            "skills": [
                ("Animals", [
                    ("Perro", "Dog"),
                    ("Gato", "Cat"),
                    ("Pájaro", "Bird"),
                    ("Caballo", "Horse")
                ]),
                ("Colors", [
                    ("Rojo", "Red"),
                    ("Azul", "Blue"),
                    ("Verde", "Green"),
                    ("Negro", "Black")
                ])
            ]
        }
    ]

    first_lesson_id = None

    for unit_index, unit_data in enumerate(units, start=1):

        unit = Unit(
            title=unit_data["title"],
            description=unit_data["description"],
            position=unit_index,
            course_id=course.id
        )

        db.add(unit)
        db.flush()

        for skill_index, (title, words) in enumerate(
            unit_data["skills"], start=1
        ):

            skill = Skill(
                title=title,
                position=skill_index,
                unit_id=unit.id
            )

            db.add(skill)
            db.flush()

            for lesson_number in range(1, 3):

                lesson = Lesson(
                    title=f"{title} {lesson_number}",
                    position=lesson_number,
                    xp_reward=10,
                    skill_id=skill.id
                )

                db.add(lesson)
                db.flush()

                if first_lesson_id is None:
                    first_lesson_id = lesson.id

                if lesson_number == 1:
                    a, b, c, d = words
                else:
                    a, b, c, d = words[2:] + words[:2]

                exercises = [
                    {
                        "type": "multiple_choice",
                        "question": f'What does "{a[0]}" mean?',
                        "options": [b[1], a[1], d[1], c[1]],
                        "answer": a[1]
                    },
                    {
                        "type": "translate",
                        "question": f'Translate "{b[1]}" into Spanish',
                        "options": b[0].split() + [
                            a[0], c[0], d[0]
                        ],
                        "answer": b[0]
                    },
                    {
                        "type": "match_pairs",
                        "question": "Match the correct pairs",
                        "options": {
                            "spanish": [
                                a[0], b[0], c[0], d[0]
                            ],
                            "english": [
                                c[1], a[1], d[1], b[1]
                            ]
                        },
                        "answer": dict(words)
                    },
                    {
                        "type": "fill_blank",
                        "question": f'{c[1]} in Spanish is ____.',
                        "options": [a[0], d[0], c[0]],
                        "answer": c[0]
                    },
                    {
                        "type": "type_answer",
                        "question": f'Write "{d[1]}" in Spanish',
                        "options": None,
                        "answer": d[0]
                    }
                ]

                for index, item in enumerate(exercises, start=1):
                    exercise = Exercise(
                        lesson_id=lesson.id,
                        position=index,
                        **item
                    )

                    db.add(exercise)

    today = date.today()

    learner = User(
        name="Alex",
        username="alex",
        xp=120,
        hearts=5,
        streak=3,
        gems=500,
        daily_goal=30,
        last_activity=today
    )

    db.add(learner)
    db.flush()

    players = [
        ("Sophia", 350),
        ("Daniel", 290),
        ("Emma", 240),
        ("Oliver", 180),
        ("Mia", 150),
        ("Lucas", 100),
        ("Isabella", 80),
        ("Ethan", 60),
        ("Amelia", 40)
    ]

    for name, xp in players:
        db.add(User(
            name=name,
            username=name.lower(),
            xp=xp,
            hearts=5,
            streak=2,
            gems=300
        ))

    db.add(UserProgress(
        user_id=learner.id,
        lesson_id=first_lesson_id,
        completed=True
    ))

    for days_ago, xp in [(0, 10), (1, 50), (2, 60)]:
        db.add(DailyActivity(
            user_id=learner.id,
            activity_date=today - timedelta(days=days_ago),
            xp_earned=xp
        ))

    badges = [
        ("First Steps", "Complete your first lesson", "star"),
        ("On Fire", "Maintain a 3-day streak", "flame"),
        ("Scholar", "Earn 100 XP", "trophy"),
        ("Champion", "Earn 500 XP", "crown"),
        ("Dedicated", "Maintain a 7-day streak", "medal")
    ]

    for index, (title, description, icon) in enumerate(badges):

        badge = Achievement(
            title=title,
            description=description,
            icon=icon
        )

        db.add(badge)
        db.flush()

        if index < 3:
            db.add(UserAchievement(
                user_id=learner.id,
                achievement_id=badge.id,
                earned_on=today
            ))

    db.commit()

    print("Database seeded successfully!")
    print("Units:", db.query(Unit).count())
    print("Skills:", db.query(Skill).count())
    print("Lessons:", db.query(Lesson).count())
    print("Exercises:", db.query(Exercise).count())
    print("Users:", db.query(User).count())


if __name__ == "__main__":
    try:
        seed_database()
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()