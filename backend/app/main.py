from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routes import auth, food, orders
import os

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Food & Fun API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(food.router, prefix="/api/food", tags=["Food Items"])
app.include_router(orders.router, prefix="/api/orders", tags=["Orders"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Food & Fun API"}
