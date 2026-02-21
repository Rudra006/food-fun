import { Injectable, signal, computed } from '@angular/core';
import { FoodItem, OrderItem } from '../models/food.model';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    cartItems = signal<(FoodItem & { quantity: number })[]>([]);

    totalItems = computed(() =>
        this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
    );

    totalPrice = computed(() =>
        this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0)
    );

    addToCart(product: FoodItem) {
        this.cartItems.update(items => {
            const existing = items.find(i => i.id === product.id);
            if (existing) {
                return items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...items, { ...product, quantity: 1 }];
        });
    }

    removeFromCart(productId: number) {
        this.cartItems.update(items => items.filter(i => i.id !== productId));
    }

    updateQuantity(productId: number, quantity: number) {
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }
        this.cartItems.update(items =>
            items.map(i => i.id === productId ? { ...i, quantity } : i)
        );
    }

    clearCart() {
        this.cartItems.set([]);
    }
}
