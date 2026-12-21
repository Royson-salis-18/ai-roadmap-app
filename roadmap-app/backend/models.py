from sqlalchemy import Column, Integer, String, Date, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from database import Base

class Week(Base):
    __tablename__ = "weeks"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String, nullable=True)
    days = relationship("Day", back_populates="week", cascade="all, delete-orphan")

class Day(Base):
    __tablename__ = "days"
    id = Column(Integer, primary_key=True, index=True)
    week_id = Column(Integer, ForeignKey("weeks.id"))
    title = Column(String, index=True)
    focus = Column(String, nullable=True)
    emoji = Column(String, nullable=True)
    total_time = Column(String, nullable=True)
    deliverable = Column(String, nullable=True)
    completed = Column(Boolean, default=False)
    week = relationship("Week", back_populates="days")
    tasks = relationship("Task", back_populates="day", cascade="all, delete-orphan")

class Task(Base):
    __tablename__ = "tasks"
    id = Column(Integer, primary_key=True, index=True)
    day_id = Column(Integer, ForeignKey("days.id"))
    title = Column(String, index=True)
    description = Column(String, nullable=True)
    time = Column(String, nullable=True)
    resource = Column(String, nullable=True)
    url = Column(String, nullable=True)
    completed = Column(Boolean, default=False)
    points = Column(Integer, default=0)
    day = relationship("Day", back_populates="tasks")

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    streak = Column(Integer, default=0)
    points = Column(Integer, default=0)
    tasks = relationship("Task", back_populates="owner")
    checkins = relationship("Checkin", back_populates="owner")

class Checkin(Base):
    __tablename__ = "checkins"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    date = Column(Date, index=True)
    tasks_completed = Column(Integer, default=0)
    owner = relationship("User", back_populates="checkins")

class Achievement(Base):
    __tablename__ = "achievements"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    code = Column(String, index=True)
    unlocked_on = Column(Date)
