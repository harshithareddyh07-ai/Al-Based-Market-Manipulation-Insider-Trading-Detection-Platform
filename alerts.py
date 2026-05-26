from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()

class Alert(BaseModel):
    id: str
    timestamp: str
    ticker: str
    type: str
    severity: str
    volume: str
    value: str
    score: float
    status: str
    suspect: str
    reasoning: str

# Dummy seed data for now
dummy_alerts = []

@router.get("/", response_model=List[Alert])
def get_alerts():
    return dummy_alerts

@router.post("/", response_model=Alert)
def create_alert(alert: Alert):
    dummy_alerts.insert(0, alert)
    return alert
