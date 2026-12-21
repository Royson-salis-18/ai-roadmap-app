from sqlalchemy.orm import Session
import models, schemas
from datetime import date, timedelta

def create_task(db: Session, task: schemas.TaskCreate):
    db_task = models.Task(**task.dict())
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def get_tasks_by_date(db: Session, date_str: str, user_id: int):
    qdate = date.fromisoformat(date_str)
    return db.query(models.Task).filter(models.Task.date == qdate, models.Task.user_id == user_id).all()

def complete_task(db: Session, task_id: int, user_id: int):
    task = db.query(models.Task).filter(models.Task.id == task_id, models.Task.user_id == user_id).first()
    if not task:
        return None
    task.status = "done"
    user = db.query(models.User).filter(models.User.id == user_id).first()
    user.points += task.points
    # Update checkin
    today = date.today()
    chk = db.query(models.Checkin).filter(models.Checkin.user_id == user_id, models.Checkin.date == today).first()
    if not chk:
        chk = models.Checkin(user_id=user_id, date=today, tasks_completed=1)
        db.add(chk)
    else:
        chk.tasks_completed += 1
    # Streak logic
    yesterday = today - timedelta(days=1)
    prev = db.query(models.Checkin).filter(models.Checkin.user_id == user_id, models.Checkin.date == yesterday).first()
    if prev and chk.tasks_completed == 1:
        user.streak += 1
    db.commit()
    return task
