import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Order } from '../../models/food.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-slate-50 min-h-screen py-20 pb-40">
      <div class="container px-4">
        <header class="mb-12">
          <h2 class="text-4xl font-black text-slate-800">Order <span class="text-[#ff4757]">History</span></h2>
          <p class="text-slate-500 mt-2">Track and manage your previous orders from Food & Fun.</p>
        </header>
        
        <div *ngIf="orders().length > 0; else noOrders" class="space-y-6 max-w-4xl">
          <div *ngFor="let order of orders()" class="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div class="flex items-center space-x-6">
                <div class="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-2xl">🛍️</div>
                <div>
                  <div class="flex items-center space-x-3 mb-1">
                    <span class="text-lg font-black text-slate-800">Order #{{ order.id }}</span>
                    <span 
                      class="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                      [ngClass]="{
                        'bg-amber-100 text-amber-700': order.status === 'Pending',
                        'bg-emerald-100 text-emerald-700': order.status === 'Delivered',
                        'bg-blue-100 text-blue-700': order.status === 'Confirmed'
                      }">
                      {{ order.status }}
                    </span>
                  </div>
                  <p class="text-sm text-slate-400 font-medium">{{ order.created_at | date:'medium' }}</p>
                </div>
              </div>
              
              <div class="flex flex-col md:items-end">
                <p class="text-2xl font-black text-[#ff4757] mb-1">\${{ order.total_price | number:'1.2-2' }}</p>
                <p class="text-xs text-slate-400 font-bold uppercase tracking-widest">{{ order.items.length }} Items</p>
              </div>
            </div>

            <div class="mt-8 pt-8 border-t border-slate-50">
              <p class="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Delivery Destination</p>
              <p class="text-slate-700 leading-relaxed">{{ order.address }}</p>
            </div>
          </div>
        </div>

        <ng-template #noOrders>
          <div class="flex flex-col items-center justify-center py-40 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <div class="text-8xl mb-8 opacity-20">📦</div>
            <h3 class="text-3xl font-black text-slate-800 mb-4">No orders yet</h3>
            <p class="text-slate-400 mb-10">Hungry? Order something delicious right now!</p>
            <a routerLink="/menu" class="btn-primary py-4 px-10">Browse Menu</a>
          </div>
        </ng-template>
      </div>
    </div>
  `,
})
export class OrdersComponent implements OnInit {
  orders = signal<Order[]>([]);

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.api.getMyOrders().subscribe(res => this.orders.set(res));
  }
}
