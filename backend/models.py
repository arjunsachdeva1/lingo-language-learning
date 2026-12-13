from sqlalchemy import (
    Column, Integer, String, Boolean,
    ForeignKey, Date, JSON, UniqueConstraint
)
from sqlalchemy.orm import relationship
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    username = Column(String, unique=True, nullable=False)
    xp = Column(Integer, default=0)
    hearts = Column(Integer, default=5)
    streak = Column(Integer, default=0)
    gems = Column(Integer, default=500)
    daily_goal = Column(Integer, default=30)
    last_activity = Column(Date, nullable=True)

    progress = relationship("UserProgress", back_populates="user")
    activities = relationship("DailyActivity", back_populates="user")


class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    language = Column(String, nullable=False)

    units = relationship("Unit", back_populates="course")


class Unit(Base):
    __tablename__ = "units"

    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    description = Column(String)
    position = Column(Integer, nullable=False)
    course_id = Column(Integer, ForeignKey("courses.id"), nullable=False)

    course = relationship("Course", back_populates="units")
    skills = relationship("Skill", back_populates="unit")


class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    position = Column(Integer, nullable=False)
    unit_id = Column(Integer, ForeignKey("units.id"), nullable=False)

    unit = relationship("Unit", back_populates="skills")
    lessons = relationship("Lesson", back_populates="skill")


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    position = Column(Integer, nullable=False)
    xp_reward = Column(Integer, default=10)
    skill_id = Column(Integer, ForeignKey("skills.id"), nullable=False)

    skill = relationship("Skill", back_populates="lessons")
    exercises = relationship("Exercise", back_populates="lesson")


class Exercise(Base):
    __tablename__ = "exercises"

    id = Column(Integer, primary_key=True)
    lesson_id = Column(Integer, ForeignKey("lessons.id"), nullable=False)
    type = Column(String, nullable=False)
    question = Column(String, nullable=False)
    options = Column(JSON, nullable=True)
    answer = Column(JSON, nullable=False)
    position = Column(Integer, nullable=False)

    lesson = relationship("Lesson", back_populates="exercises")


class UserProgress(Base):
    __tablename__ = "user_progress"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    lesson_id = Column(Integer, ForeignKey("lessons.id"), nullable=False)
    completed = Column(Boolean, default=False)

    user = relationship("User", back_populates="progress")
    lesson = relationship("Lesson")

    __table_args__ = (
        UniqueConstraint("user_id", "lesson_id"),
    )


class DailyActivity(Base):
    __tablename__ = "daily_activity"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    activity_date = Column(Date, nullable=False)
    xp_earned = Column(Integer, default=0)

    user = relationship("User", back_populates="activities")

    __table_args__ = (
        UniqueConstraint("user_id", "activity_date"),
    )


class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    description = Column(String)
    icon = Column(String)


class UserAchievement(Base):
    __tablename__ = "user_achievements"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    achievement_id = Column(
        Integer, ForeignKey("achievements.id"), nullable=False
    )
    earned_on = Column(Date, nullable=False)

    __table_args__ = (
        UniqueConstraint("user_id", "achievement_id"),
    )
class SolvedExercise(Base):
    __tablename__ = "solved_exercises"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    exercise_id = Column(Integer, ForeignKey("exercises.id"), nullable=False)

    __table_args__ = (
        UniqueConstraint("user_id", "exercise_id"),
    )