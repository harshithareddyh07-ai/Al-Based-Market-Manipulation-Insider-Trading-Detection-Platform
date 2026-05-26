from fastapi import APIRouter
from typing import Dict, Any

router = APIRouter()

dummy_network = {"nodes": [], "links": []}

@router.get("/")
def get_network() -> Dict[str, Any]:
    return dummy_network
