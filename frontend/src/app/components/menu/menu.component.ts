import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { Category, FoodItem } from '../../models/food.model';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-slate-50 min-h-screen py-16">
      <div class="container px-4">
        <header class="mb-12">
          <h2 class="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Curated <span class="text-[#ff4757]">Menu For You</span>
          </h2>
          <p class="text-slate-500 max-w-xl leading-relaxed">
            Discover a wide range of delicious items from local favorites. Carefully selected and prepared just for you.
          </p>
        </header>
        
        <!-- Categories -->
        <div class="flex items-center space-x-4 overflow-x-auto pb-6 scrollbar-hide mb-10">
          <button 
            class="px-8 py-3 rounded-2xl whitespace-nowrap font-bold transition-all border-2"
            [class.bg-[#ff4757]!]="selectedCat() === null"
            [class.text-white!]="selectedCat() === null"
            [class.border-[#ff4757]!]="selectedCat() === null"
            [class.bg-white]="selectedCat() !== null"
            [class.text-slate-600]="selectedCat() !== null"
            [class.border-slate-200]="selectedCat() !== null"
            [class.hover:border-[#ff4757]]="selectedCat() !== null"
            (click)="selectCategory(null)">
            All Items
          </button>
          <button 
            *ngFor="let cat of categories()" 
            class="px-8 py-3 rounded-2xl whitespace-nowrap font-bold transition-all border-2 bg-white"
            [class.bg-[#ff4757]!]="selectedCat() === cat.id"
            [class.text-white!]="selectedCat() === cat.id"
            [class.border-[#ff4757]!]="selectedCat() === cat.id"
            [class.text-slate-600]="selectedCat() !== cat.id"
            [class.border-slate-200]="selectedCat() !== cat.id"
            [class.hover:border-[#ff4757]]="selectedCat() !== cat.id"
            (click)="selectCategory(cat.id)">
            {{ cat.name }}
          </button>
        </div>

        <!-- Food Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <div *ngFor="let item of foodItems()" class="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col">
            <div class="relative h-64 overflow-hidden">
              <img [src]="item.image_url" class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" [alt]="item.name">
              <div class="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-2xl shadow-sm">
                <span class="text-lg font-black text-[#ff4757]">\${{ item.price }}</span>
              </div>
            </div>
            <div class="p-8 flex-grow flex flex-col">
              <h3 class="text-xl font-black text-slate-800 mb-3">{{ item.name }}</h3>
              <p class="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">{{ item.description }}</p>
              
              <button 
                (click)="cart.addToCart(item)"
                class="w-full py-4 bg-slate-100 text-slate-800 font-bold rounded-2xl hover:bg-[#ff4757] hover:text-white transition-all duration-300 flex items-center justify-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class MenuComponent implements OnInit {
  categories = signal<Category[]>([]);
  foodItems = signal<FoodItem[]>([]);
  selectedCat = signal<number | null>(null);

  constructor(private api: ApiService, public cart: CartService) { }

  ngOnInit() {
    this.api.getCategories().subscribe(res => this.categories.set(res));
    this.loadFood();
  }

  selectCategory(id: number | null) {
    this.selectedCat.set(id);
    this.loadFood();
  }

  loadFood() {
    this.api.getFoodItems(this.selectedCat() || undefined).subscribe(res => this.foodItems.set(res));
  }
}
