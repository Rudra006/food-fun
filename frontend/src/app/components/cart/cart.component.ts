import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="bg-slate-50 min-h-screen py-20 pb-40">
      <div class="container px-4">
        <h2 class="text-4xl font-black text-slate-800 mb-10">Your <span class="text-[#ff4757]">Hunger Basket</span></h2>
        
        <div class="flex flex-col lg:flex-row gap-12" *ngIf="cart.cartItems().length > 0; else emptyCart">
          <!-- Item List -->
          <div class="flex-grow space-y-4">
            <div *ngFor="let item of cart.cartItems()" class="bg-white p-6 rounded-[2rem] flex items-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <img [src]="item.image_url" class="w-24 h-24 rounded-2xl object-cover shadow-inner" [alt]="item.name">
              <div class="flex-grow ml-6">
                <h4 class="text-xl font-bold text-slate-800">{{ item.name }}</h4>
                <p class="text-[#ff4757] font-black mt-1">\${{ item.price }}</p>
              </div>
              
              <div class="flex items-center bg-slate-50 rounded-2xl p-2 space-x-4 border border-slate-100">
                <button 
                  (click)="cart.updateQuantity(item.id, item.quantity - 1)"
                  class="w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow-sm font-bold text-slate-600 hover:text-[#ff4757] transition-colors">-</button>
                <span class="text-lg font-black w-6 text-center text-slate-800">{{ item.quantity }}</span>
                <button 
                  (click)="cart.updateQuantity(item.id, item.quantity + 1)"
                  class="w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow-sm font-bold text-slate-600 hover:text-[#ff4757] transition-colors">+</button>
              </div>

              <button 
                class="ml-8 text-slate-300 hover:text-red-500 transition-colors p-2"
                (click)="cart.removeFromCart(item.id)">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
          </div>

          <!-- Summary & Checkout -->
          <div class="w-full lg:w-[450px]">
            <div class="bg-slate-900 text-white p-10 rounded-[3rem] sticky top-32 shadow-2xl shadow-slate-900/40">
              <h3 class="text-2xl font-black mb-8">Order Summary</h3>
              
              <div class="space-y-4 mb-8">
                <div class="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span class="text-white font-bold">\${{ cart.totalPrice() | number:'1.2-2' }}</span>
                </div>
                <div class="flex justify-between text-slate-400">
                  <span>Delivery Fee</span>
                  <span class="text-white font-bold">$2.00</span>
                </div>
                <div class="pt-4 border-t border-slate-800 flex justify-between">
                  <span class="text-xl font-bold">Total Payout</span>
                  <span class="text-3xl font-black text-[#ff4757]">\${{ cart.totalPrice() + 2 | number:'1.2-2' }}</span>
                </div>
              </div>

              <div class="space-y-6" *ngIf="auth.currentUser(); else loginPrompt">
                <div>
                  <label class="block text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Delivery Address</label>
                  <textarea 
                    [(ngModel)]="address" 
                    placeholder="Street, Building, Flat No..." 
                    class="w-full bg-slate-800 border-none rounded-2xl p-4 text-white focus:ring-2 focus:ring-[#ff4757] h-32 transition-all outline-none"
                  ></textarea>
                </div>
                <button 
                  class="btn-primary w-full py-5 text-xl tracking-wide shadow-red-500/20"
                  [disabled]="!address || isProcessing"
                  (click)="checkout()">
                  {{ isProcessing ? 'Processing...' : 'Confirm Order' }}
                </button>
              </div>
              
              <ng-template #loginPrompt>
                <div class="bg-[#ff4757]/10 border border-[#ff4757]/20 p-6 rounded-2xl">
                  <p class="text-slate-300 text-sm mb-4">You need to be logged in to complete your purchase.</p>
                  <a routerLink="/login" class="btn-primary w-full py-4 block text-center shadow-none">Login to Checkout</a>
                </div>
              </ng-template>
            </div>
          </div>
        </div>

        <ng-template #emptyCart>
          <div class="flex flex-col items-center justify-center py-40 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <div class="text-8xl mb-8 opacity-20">🛒</div>
            <h3 class="text-3xl font-black text-slate-800 mb-4">Your basket is empty</h3>
            <p class="text-slate-400 mb-10">Seems like you haven't added any deliciousness yet.</p>
            <a routerLink="/menu" class="btn-primary py-4 px-10">Explore Menu</a>
          </div>
        </ng-template>
      </div>
    </div>
  `,
})
export class CartComponent {
  address: string = '';
  isProcessing = false;

  constructor(
    public cart: CartService,
    public auth: AuthService,
    private api: ApiService,
    private router: Router
  ) { }

  checkout() {
    if (this.isProcessing) return;
    this.isProcessing = true;

    const orderItems = this.cart.cartItems().map(i => ({
      food_item_id: i.id,
      quantity: i.quantity
    }));

    this.api.placeOrder({
      address: this.address,
      items: orderItems
    }).subscribe({
      next: () => {
        this.cart.clearCart();
        this.isProcessing = false;
        alert('Order placed successfully! Redirecting to your orders...');
        this.router.navigate(['/orders']);
      },
      error: () => {
        this.isProcessing = false;
        alert('Failed to place order. Please try again.');
      }
    });
  }
}
