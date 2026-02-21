from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import database
from ..models import models
from ..schemas import schemas
from .auth import get_current_user

router = APIRouter()

@router.post("/", response_model=schemas.Order)
def create_order(order: schemas.OrderCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    total_price = 0
    order_items = []
    
    for item in order.items:
        food_item = db.query(models.FoodItem).filter(models.FoodItem.id == item.food_item_id).first()
        if not food_item:
            raise HTTPException(status_code=404, detail=f"Food item {item.food_item_id} not found")
        
        item_total = food_item.price * item.quantity
        total_price += item_total
        
        order_items.append(models.OrderItem(
            food_item_id=item.food_item_id,
            quantity=item.quantity,
            price=food_item.price
        ))
    
    db_order = models.Order(
        user_id=current_user.id,
        total_price=total_price,
        address=order.address,
        status="Pending",
        items=order_items
    )
    
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order

@router.get("/my-orders", response_model=List[schemas.Order])
def get_my_orders(current_user: models.User = Depends(get_current_user), db: Session = Depends(database.get_db)):
    return db.query(models.Order).filter(models.Order.user_id == current_user.id).all()

@router.get("/all", response_model=List[schemas.Order])
def get_all_orders(current_user: models.User = Depends(get_current_user), db: Session = Depends(database.get_db)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized")
    return db.query(models.Order).order_by(models.Order.created_at.desc()).all()

@router.patch("/{order_id}/status", response_model=schemas.Order)
def update_order_status(order_id: int, order_update: schemas.OrderStatusUpdate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    db_order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    db_order.status = order_update.status
    db.commit()
    db.refresh(db_order)
    return db_order

@router.delete("/{order_id}")
def delete_order(order_id: int, current_user: models.User = Depends(get_current_user), db: Session = Depends(database.get_db)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    db_order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    db.delete(db_order)
    db.commit()
    return {"message": "Order deleted successfully"}

@router.get("/{order_id}", response_model=schemas.Order)
def get_order(order_id: int, current_user: models.User = Depends(get_current_user), db: Session = Depends(database.get_db)):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if not current_user.is_admin and order.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    return order
