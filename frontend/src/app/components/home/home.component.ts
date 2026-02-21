import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="relative h-[650px] w-full overflow-hidden flex items-center">
      <div class="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200" 
          class="h-full w-full object-cover" 
          alt="Hero background"
        >
        <div class="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent"></div>
      </div>

      <div class="container relative z-10">
        <div class="max-w-2xl px-4">
          <span class="inline-block px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-[#ff4757] bg-[#ff4757]/10 rounded-full">
            Taste the Best In Town
          </span>
          <h1 class="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Everything You Love <br/>
            <span class="text-[#ff4757]">In One Place.</span>
          </h1>
          <p class="text-lg text-slate-200 mb-10 max-w-lg leading-relaxed">
            Experience the finest flavors delivered right to your doorstep. Fast, fresh, and always reliable.
          </p>
          <div class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a routerLink="/menu" class="btn-primary flex items-center justify-center space-x-2 text-lg">
              <span>Order Now</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
            <a routerLink="/menu" class="px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center">
              View All Menu
            </a>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Feature Section -->
    <section class="container -mt-20 relative z-20 px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="glass p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-500 shadow-xl shadow-slate-200/50">
          <div class="w-16 h-16 bg-[#ff4757]/10 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">🚀</div>
          <h3 class="text-xl font-bold mb-3 text-slate-800">Swift Delivery</h3>
          <p class="text-slate-500 leading-relaxed">Your food arrives hot and fresh in record time, usually under 30 minutes.</p>
        </div>
        <div class="glass p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-500 shadow-xl shadow-slate-200/50">
          <div class="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">🥗</div>
          <h3 class="text-xl font-bold mb-3 text-slate-800">Quality Food</h3>
          <p class="text-slate-500 leading-relaxed">We partner with top-rated restaurants to ensure high-quality standards.</p>
        </div>
        <div class="glass p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-500 shadow-xl shadow-slate-200/50">
          <div class="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">💳</div>
          <h3 class="text-xl font-bold mb-3 text-slate-800">Easy Payment</h3>
          <p class="text-slate-500 leading-relaxed">Secure and seamless checkout with multiple payment options available.</p>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent { }
