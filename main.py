from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import alerts, stocks, network, chat

app = FastAPI(
    title="AegisMarket AI API",
    description="Backend API for Market Manipulation Detection Platform",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(alerts.router, prefix="/api/alerts", tags=["alerts"])
app.include_router(stocks.router, prefix="/api/stocks", tags=["stocks"])
app.include_router(network.router, prefix="/api/network", tags=["network"])
app.include_router(chat.router, prefix="/api/chat", tags=["chat"])

@app.get("/")
def read_root():
    return {"status": "AegisMarket AI Co-processor Active", "docs": "/docs"}
