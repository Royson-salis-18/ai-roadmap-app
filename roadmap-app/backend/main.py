from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import crud, models, schemas
from database import SessionLocal, engine
from datetime import date

models.Base.metadata.create_all(bind=engine)
app = FastAPI(title="Roadmap API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Roadmap Endpoints ---
@app.post("/weeks/", response_model=schemas.WeekRead)
def create_week(week: schemas.WeekCreate, db: Session = Depends(get_db)):
    db_week = models.Week(title=week.title, description=week.description)
    db.add(db_week)
    db.commit()
    db.refresh(db_week)
    return db_week

@app.get("/weeks/", response_model=list[schemas.WeekRead])
def get_weeks(db: Session = Depends(get_db)):
    return db.query(models.Week).all()

@app.post("/days/", response_model=schemas.DayRead)
def create_day(day: schemas.DayCreate, week_id: int, db: Session = Depends(get_db)):
    db_day = models.Day(week_id=week_id, **day.dict())
    db.add(db_day)
    db.commit()
    db.refresh(db_day)
    return db_day

@app.get("/weeks/{week_id}/days/", response_model=list[schemas.DayRead])
def get_days(week_id: int, db: Session = Depends(get_db)):
    return db.query(models.Day).filter(models.Day.week_id == week_id).all()

@app.post("/tasks/", response_model=schemas.TaskRead)
def create_task(task: schemas.TaskCreate, day_id: int, db: Session = Depends(get_db)):
    db_task = models.Task(day_id=day_id, **task.dict())
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

@app.get("/days/{day_id}/tasks/", response_model=list[schemas.TaskRead])
def get_tasks(day_id: int, db: Session = Depends(get_db)):
    return db.query(models.Task).filter(models.Task.day_id == day_id).all()

@app.patch("/tasks/{task_id}/complete", response_model=schemas.TaskRead)
def complete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    task.completed = True
    db.commit()
    db.refresh(task)
    return task
