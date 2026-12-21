import csv
from datetime import date
from database import SessionLocal, engine
import models

models.Base.metadata.create_all(bind=engine)
db = SessionLocal()

with open("tasks_seed.csv") as f:
    reader = csv.DictReader(f)
    for row in reader:
        task = models.Task(
            user_id=int(row["user_id"]),
            title=row["title"],
            description=row["description"],
            date=date.fromisoformat(row["date"]),
            phase=row["phase"],
            points=int(row["points"]),
        )
        db.add(task)
db.commit()
db.close()
