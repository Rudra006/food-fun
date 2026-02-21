import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="sticky top-0 z-50 w-full glass shadow-sm transition-all duration-300">
      <div class="container flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <a routerLink="/" class="text-2xl font-black tracking-tight text-[#ff4757]">
          Food <span class="text-slate-800"> & Fun</span>
        </a>
        
        <nav class="hidden items-center space-x-8 md:flex">
          <a routerLink="/menu" class="text-sm font-medium text-slate-600 hover:text-[#ff4757] transition-colors">Menu</a>
          <a routerLink="/orders" *ngIf="auth.currentUser()" class="text-sm font-medium text-slate-600 hover:text-[#ff4757] transition-colors">My Orders</a>
          <a routerLink="/admin" *ngIf="auth.currentUser()?.is_admin" class="text-sm font-bold text-[#ff4757] hover:text-[#ff6b81] transition-colors bg-red-50 px-4 py-2 rounded-xl">Admin Panel</a>
          
          <a routerLink="/cart" class="relative group flex items-center space-x-2 bg-slate-100/50 hover:bg-[#ff4757]/10 px-4 py-2 rounded-full transition-all">
            <span class="text-sm font-semibold text-slate-700">Cart</span>
            <span class="flex h-5 w-5 items-center justify-center rounded-full bg-[#ff4757] text-[10px] font-bold text-white group-hover:scale-110 transition-transform">
              {{ cart.totalItems() }}
            </span>
          </a>

          <ng-container *ngIf="!auth.currentUser(); else userMenu">
            <a routerLink="/login" class="btn-primary text-sm shadow-none py-2 px-6">Login</a>
          </ng-container>
          <ng-template #userMenu>
            <div class="flex items-center space-x-6 border-l pl-8">
              <span class="text-sm font-bold text-slate-800">{{ auth.currentUser()?.full_name }}</span>
              <button (click)="auth.logout()" class="text-[10px] font-black text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest">
                Logout
              </button>
            </div>
          </ng-template>
        </nav>

        <!-- Mobile Menu Toggle -->
        <button class="md:hidden text-slate-600 p-2" (click)="isMobileMenuOpen.set(!isMobileMenuOpen())">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path *ngIf="!isMobileMenuOpen()" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            <path *ngIf="isMobileMenuOpen()" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div *ngIf="isMobileMenuOpen()" class="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 animate-in slide-in-from-top duration-300">
        <a routerLink="/menu" (click)="isMobileMenuOpen.set(false)" class="block px-4 py-3 text-lg font-bold text-slate-800 hover:bg-slate-50 rounded-2xl">Menu</a>
        <a routerLink="/orders" *ngIf="auth.currentUser()" (click)="isMobileMenuOpen.set(false)" class="block px-4 py-3 text-lg font-bold text-slate-800 hover:bg-slate-50 rounded-2xl">My Orders</a>
        <a routerLink="/admin" *ngIf="auth.currentUser()?.is_admin" (click)="isMobileMenuOpen.set(false)" class="block px-4 py-3 text-lg font-bold text-[#ff4757] hover:bg-red-50 rounded-2xl">Admin Dashboard</a>
        <a routerLink="/cart" (click)="isMobileMenuOpen.set(false)" class="block px-4 py-3 text-lg font-bold text-slate-800 hover:bg-slate-50 rounded-2xl flex items-center justify-between">
          <span>Cart</span>
          <span class="bg-[#ff4757] text-white px-3 py-1 rounded-full text-xs font-black">{{ cart.totalItems() }}</span>
        </a>
        <hr class="border-slate-100">
        <div *ngIf="!auth.currentUser()" (click)="isMobileMenuOpen.set(false)">
          <a routerLink="/login" class="btn-primary flex justify-center py-4">Login</a>
        </div>
        <div *ngIf="auth.currentUser()" class="flex items-center justify-between px-4 py-2">
          <span class="font-bold text-slate-800">{{ auth.currentUser()?.full_name }}</span>
          <button (click)="auth.logout(); isMobileMenuOpen.set(false)" class="text-sm font-bold text-red-500 uppercase tracking-widest">Logout</button>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  isMobileMenuOpen = signal(false);
  constructor(public auth: AuthService, public cart: CartService) { }
}
