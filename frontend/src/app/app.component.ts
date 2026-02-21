import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent],
  template: `
    <div class="flex flex-col min-h-screen">
      <app-header></app-header>
      <main class="flex-grow">
        <router-outlet></router-outlet>
      </main>
      <footer class="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div class="container px-4 text-center">
          <p class="text-sm font-medium">&copy; 2026 Food & Fun. Crafting delicious experiences.</p>
          <div class="mt-4 flex justify-center space-x-6 text-xs uppercase tracking-widest font-bold">
            <a href="#" class="hover:text-white transition-colors">Privacy</a>
            <a href="#" class="hover:text-white transition-colors">Terms</a>
            <a href="#" class="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class AppComponent { }
