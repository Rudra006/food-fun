import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Category, FoodItem, Order } from '../models/food.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  getCategories() {
    return this.http.get<Category[]>(`${this.apiUrl}/food/categories`);
  }

  getFoodItems(categoryId?: number) {
    let url = `${this.apiUrl}/food/items`;
    if (categoryId) url += `?category_id=${categoryId}`;
    return this.http.get<FoodItem[]>(url);
  }

  getFoodItem(id: number) {
    return this.http.get<FoodItem>(`${this.apiUrl}/food/items/${id}`);
  }

  placeOrder(order: Order) {
    return this.http.post<Order>(`${this.apiUrl}/orders/`, order);
  }

  getMyOrders() {
    return this.http.get<Order[]>(`${this.apiUrl}/orders/my-orders`);
  }

  // Admin Methods
  addCategory(category: any) {
    return this.http.post<Category>(`${this.apiUrl}/food/categories`, category);
  }

  addFoodItem(item: any) {
    return this.http.post<FoodItem>(`${this.apiUrl}/food/items`, item);
  }

  deleteFoodItem(id: number) {
    return this.http.delete(`${this.apiUrl}/food/items/${id}`);
  }

  getAllOrders() {
    return this.http.get<Order[]>(`${this.apiUrl}/orders/all`);
  }

  updateOrderStatus(orderId: number, status: string) {
    return this.http.patch<Order>(`${this.apiUrl}/orders/${orderId}/status`, { status });
  }

  deleteOrder(orderId: number) {
    return this.http.delete(`${this.apiUrl}/orders/${orderId}`);
  }
}
