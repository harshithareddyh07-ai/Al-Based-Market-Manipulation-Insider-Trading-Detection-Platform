from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

@router.post("/")
def chat_interaction(req: ChatRequest):
    return {"response": "This is a dummy response from the AI Copilot."}
