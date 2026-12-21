from pydantic import BaseModel
from datetime import date
from typing import List, Optional

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    time: Optional[str] = None
    resource: Optional[str] = None
    url: Optional[str] = None
    points: int = 0

class TaskCreate(TaskBase):
    pass

class TaskRead(TaskBase):
    id: int
    completed: bool
    class Config:
        orm_mode = True

class CheckinBase(BaseModel):
    user_id: int
    date: date

class CheckinCreate(CheckinBase):
    tasks_completed: int

class CheckinRead(CheckinBase):
    id: int
    tasks_completed: int
    class Config:
        orm_mode = True

class DayBase(BaseModel):
    title: str
    focus: Optional[str] = None
    emoji: Optional[str] = None
    total_time: Optional[str] = None
    deliverable: Optional[str] = None

class DayCreate(DayBase):
    pass

class DayRead(DayBase):
    id: int
    completed: bool
    tasks: List[TaskRead] = []
    class Config:
        orm_mode = True

class WeekBase(BaseModel):
    title: str
    description: Optional[str] = None

class WeekCreate(WeekBase):
    pass

class WeekRead(WeekBase):
    id: int
    days: List[DayRead] = []
    class Config:
        orm_mode = True
