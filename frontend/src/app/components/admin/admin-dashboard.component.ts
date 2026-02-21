import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Category, FoodItem, Order } from '../../models/food.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-slate-50 min-h-screen py-10 px-4">
      <div class="max-w-7xl mx-auto">
        <header class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 class="text-4xl font-black text-slate-900 mb-2">Admin <span class="text-[#ff4757]">Dashboard</span></h2>
            <p class="text-slate-500 font-medium whitespace-pre">Manage your menu, categories, and customer orders with ease.</p>
          </div>
          
          <div class="flex items-center space-x-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
            <button 
              (click)="activeTab.set('orders')" 
              [class]="activeTab() === 'orders' ? 'bg-[#ff4757] text-white' : 'text-slate-600 hover:bg-slate-50'"
              class="px-6 py-2.5 rounded-xl font-bold transition-all text-sm">
              Orders
            </button>
            <button 
              (click)="activeTab.set('menu')" 
              [class]="activeTab() === 'menu' ? 'bg-[#ff4757] text-white' : 'text-slate-600 hover:bg-slate-50'"
              class="px-6 py-2.5 rounded-xl font-bold transition-all text-sm">
              Menu Items
            </button>
            <button 
              (click)="activeTab.set('categories')" 
              [class]="activeTab() === 'categories' ? 'bg-[#ff4757] text-white' : 'text-slate-600 hover:bg-slate-50'"
              class="px-6 py-2.5 rounded-xl font-bold transition-all text-sm">
              Categories
            </button>
          </div>
        </header>

        <!-- Orders Section -->
        <div *ngIf="activeTab() === 'orders'" class="space-y-6">
          <div *ngFor="let order of allOrders()" class="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div class="space-y-4">
                <div class="flex items-center space-x-3">
                  <span class="text-xl font-black text-slate-800">#{{ order.id }}</span>
                  <span class="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {{ order.created_at | date:'short' }}
                  </span>
                </div>
                <div>
                  <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Customer ID</p>
                  <p class="font-bold text-slate-800">User #{{ order.user_id }}</p>
                </div>
              </div>

              <div class="lg:col-span-2">
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Order Items</p>
                <div class="flex flex-wrap gap-2">
                  <div *ngFor="let item of order.items" class="bg-slate-50 px-4 py-2 rounded-xl text-sm border border-slate-100">
                    <span class="font-bold text-slate-800">Item #{{ item.food_item_id }}</span>
                    <span class="ml-2 text-slate-500">x{{ item.quantity }}</span>
                  </div>
                </div>
                <div class="mt-4">
                  <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Delivery Address</p>
                  <p class="text-sm text-slate-600 font-medium">{{ order.address }}</p>
                </div>
              </div>

              <div class="space-y-4 flex flex-col justify-between">
                <div>
                    <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Payment</p>
                    <p class="text-2xl font-black text-[#ff4757]">\${{ order.total_price | number:'1.2-2' }}</p>
                </div>
                
                <div class="space-y-3">
                  <select 
                    [ngModel]="order.status" 
                    (ngModelChange)="updateOrderStatus(order.id!, $event)"
                    class="w-full bg-slate-100 border-2 border-transparent focus:border-[#ff4757] rounded-xl p-3 text-sm font-bold outline-none transition-all">
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  <button (click)="deleteOrder(order.id!)" class="w-full py-2 text-xs font-black text-red-500 hover:bg-red-50 rounded-lg transition-colors uppercase tracking-widest">
                    Delete Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Menu Management -->
        <div *ngIf="activeTab() === 'menu'" class="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <!-- Add Item Form -->
          <div class="lg:col-span-1">
            <div class="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 sticky top-24">
              <h3 class="text-2xl font-black text-slate-800 mb-6">Add <span class="text-[#ff4757]">New Item</span></h3>
              <form (submit)="addFoodItem()" class="space-y-5">
                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-2">Item Name</label>
                  <input [(ngModel)]="newItem.name" name="name" class="admin-input" placeholder="e.g. Truffle Pizza" required>
                </div>
                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-2">Description</label>
                  <textarea [(ngModel)]="newItem.description" name="desc" class="admin-input min-h-[100px]" placeholder="Short description..." required></textarea>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-2">Price ($)</label>
                    <input type="number" [(ngModel)]="newItem.price" name="price" class="admin-input" step="0.01" required>
                  </div>
                  <div class="space-y-2">
                    <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-2">Category</label>
                    <select [(ngModel)]="newItem.category_id" name="cat" class="admin-input" required>
                      <option *ngFor="let cat of categories()" [value]="cat.id">{{ cat.name }}</option>
                    </select>
                  </div>
                </div>
                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-2">Image URL</label>
                  <input [(ngModel)]="newItem.image_url" name="img" class="admin-input" placeholder="https://...">
                </div>
                <button type="submit" class="btn-primary w-full py-4 mt-4 shadow-red-500/20">Add to Menu</button>
              </form>
            </div>
          </div>

          <!-- Item List -->
          <div class="lg:col-span-2 space-y-4">
            <div *ngFor="let item of foodItems()" class="bg-white p-4 rounded-3xl flex items-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <img [src]="item.image_url" class="w-24 h-24 rounded-2xl object-cover shrink-0">
              <div class="ml-6 flex-grow">
                <div class="flex items-center justify-between mb-1">
                  <h4 class="text-lg font-black text-slate-800">{{ item.name }}</h4>
                  <span class="text-lg font-black text-[#ff4757]">\${{ item.price }}</span>
                </div>
                <p class="text-sm text-slate-400 mb-3 line-clamp-1">{{ item.description }}</p>
                <div class="flex items-center justify-between">
                    <span class="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-bold uppercase tracking-widest">
                        Category ID: {{ item.category_id }}
                    </span>
                    <button (click)="deleteFoodItem(item.id)" class="text-[10px] font-black text-red-400 hover:text-red-500 uppercase tracking-widest transition-colors">
                        Remove Item
                    </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Categories Management -->
        <div *ngIf="activeTab() === 'categories'" class="max-w-4xl mx-auto">
          <div class="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 mb-10">
            <h3 class="text-2xl font-black text-slate-800 mb-8 text-center">Manage <span class="text-[#ff4757]">Categories</span></h3>
            <form (submit)="addCategory()" class="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              <div class="space-y-2 md:col-span-1">
                <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-2">Name</label>
                <input [(ngModel)]="newCategory.name" name="catName" class="admin-input" placeholder="e.g. Pasta" required>
              </div>
              <div class="space-y-2 md:col-span-1">
                <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-2">Image URL</label>
                <input [(ngModel)]="newCategory.image_url" name="catImg" class="admin-input" placeholder="https://...">
              </div>
              <button type="submit" class="btn-primary py-4 px-8 shadow-red-500/20">Create Category</button>
            </form>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div *ngFor="let cat of categories()" class="relative group bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all text-center">
              <img [src]="cat.image_url" class="w-20 h-20 rounded-2xl object-cover mx-auto mb-4 grayscale group-hover:grayscale-0 transition-all">
              <p class="font-bold text-slate-800">{{ cat.name }}</p>
              <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">ID: {{ cat.id }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-input {
      @apply w-full bg-slate-50 border-2 border-transparent focus:border-[#ff4757] focus:bg-white rounded-2xl p-4 transition-all outline-none font-medium;
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  activeTab = signal('orders');
  allOrders = signal<Order[]>([]);
  foodItems = signal<FoodItem[]>([]);
  categories = signal<Category[]>([]);

  newItem: any = { name: '', description: '', price: 0, category_id: 1, image_url: '' };
  newCategory: any = { name: '', image_url: '' };

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.refreshData();
  }

  refreshData() {
    this.api.getAllOrders().subscribe(res => this.allOrders.set(res));
    this.api.getFoodItems().subscribe(res => this.foodItems.set(res));
    this.api.getCategories().subscribe(res => this.categories.set(res));
  }

  addFoodItem() {
    this.api.addFoodItem(this.newItem).subscribe(() => {
      this.refreshData();
      this.newItem = { name: '', description: '', price: 0, category_id: 1, image_url: '' };
    });
  }

  deleteFoodItem(id: number) {
    if (confirm('Are you sure you want to delete this item?')) {
      this.api.deleteFoodItem(id).subscribe(() => this.refreshData());
    }
  }

  addCategory() {
    this.api.addCategory(this.newCategory).subscribe(() => {
      this.refreshData();
      this.newCategory = { name: '', image_url: '' };
    });
  }

  updateOrderStatus(orderId: number, status: string) {
    this.api.updateOrderStatus(orderId, status).subscribe(() => this.refreshData());
  }

  deleteOrder(orderId: number) {
    if (confirm('Delete this order permanently?')) {
      this.api.deleteOrder(orderId).subscribe(() => this.refreshData());
    }
  }
}
