from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import database
from ..models import models
from ..schemas import schemas
from .auth import get_current_user

router = APIRouter()

# Categories
@router.get("/categories", response_model=List[schemas.Category])
def get_categories(db: Session = Depends(database.get_db)):
    return db.query(models.Category).all()

@router.post("/categories", response_model=schemas.Category)
def create_category(category: schemas.CategoryCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized")
    db_category = models.Category(**category.dict())
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    return db_category

# Food Items
@router.get("/items", response_model=List[schemas.FoodItem])
def get_food_items(category_id: int = None, db: Session = Depends(database.get_db)):
    query = db.query(models.FoodItem)
    if category_id:
        query = query.filter(models.FoodItem.category_id == category_id)
    return query.all()

@router.get("/items/{item_id}", response_model=schemas.FoodItem)
def get_food_item(item_id: int, db: Session = Depends(database.get_db)):
    item = db.query(models.FoodItem).filter(models.FoodItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@router.post("/items", response_model=schemas.FoodItem)
def create_food_item(item: schemas.FoodItemCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized")
    db_item = models.FoodItem(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item
@router.delete("/items/{item_id}")
def delete_food_item(item_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    db_item = db.query(models.FoodItem).filter(models.FoodItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    db.delete(db_item)
    db.commit()
    return {"message": "Item deleted successfully"}
