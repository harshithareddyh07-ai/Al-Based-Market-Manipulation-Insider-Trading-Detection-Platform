from fastapi import APIRouter
from typing import Dict, List, Any

router = APIRouter()

dummy_stocks = {}

@router.get("/")
def get_stocks() -> Dict[str, List[Any]]:
    return dummy_stocks
