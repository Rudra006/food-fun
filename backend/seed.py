from app.database import SessionLocal, engine
from app.models import models
from app.auth import get_password_hash

def seed():
    models.Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Create Admin
    if not db.query(models.User).filter(models.User.email == "admin@foodfun.com").first():
        admin = models.User(
            email="admin@foodfun.com",
            hashed_password=get_password_hash("admin123"),
            full_name="Admin User",
            is_admin=True
        )
        db.add(admin)
    
    # Create Categories
    categories = [
        {"name": "Burgers", "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"},
        {"name": "Pizza", "image_url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"},
        {"name": "Sushi", "image_url": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500"},
        {"name": "Desserts", "image_url": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500"}
    ]
    
    for cat_data in categories:
        if not db.query(models.Category).filter(models.Category.name == cat_data["name"]).first():
            db.add(models.Category(**cat_data))
    
    db.commit()
    
    # Create Food Items
    burger_cat = db.query(models.Category).filter(models.Category.name == "Burgers").first()
    pizza_cat = db.query(models.Category).filter(models.Category.name == "Pizza").first()
    
    items = [
        {"name": "Classic Cheeseburger", "description": "Juicy beef patty with cheddar cheese", "price": 9.99, "category_id": burger_cat.id, "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"},
        {"name": "Margherita Pizza", "description": "Fresh mozzarella, tomatoes, and basil", "price": 12.99, "category_id": pizza_cat.id, "image_url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"},
        {"name": "Pepperoni Pizza", "description": "Classic pepperoni with mozzarella", "price": 14.99, "category_id": pizza_cat.id, "image_url": "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500"}
    ]
    
    for item_data in items:
        if not db.query(models.FoodItem).filter(models.FoodItem.name == item_data["name"]).first():
            db.add(models.FoodItem(**item_data))
            
    db.commit()
    db.close()
    print("Database seeded successfully!")

if __name__ == "__main__":
    seed()
