import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center py-20 px-4 bg-slate-50">
      <div class="w-full max-w-md">
        <div class="bg-white rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden">
          <!-- Header -->
          <div class="bg-slate-900 p-10 text-white text-center">
            <h2 class="text-3xl font-black mb-2">{{ isLogin ? 'Welcome Back' : 'Create Account' }}</h2>
            <p class="text-slate-400 text-sm">Experience the joy of <span class="text-[#ff4757]">Food & Fun</span></p>
          </div>

          <!-- Form -->
          <form (submit)="onSubmit()" #f="ngForm" class="p-10 space-y-6">
            <div *ngIf="!isLogin" class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
              <input 
                type="text" [(ngModel)]="user.full_name" name="name" 
                class="w-full bg-slate-50 border-2 border-transparent focus:border-[#ff4757] focus:bg-white rounded-2xl p-4 transition-all outline-none font-medium" 
                placeholder="John Doe" required
              >
            </div>

            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
              <input 
                type="email" [(ngModel)]="user.email" name="email" 
                class="w-full bg-slate-50 border-2 border-transparent focus:border-[#ff4757] focus:bg-white rounded-2xl p-4 transition-all outline-none font-medium" 
                placeholder="hello@example.com" required
              >
            </div>

            <div class="space-y-2">
              <label class="text-xs font-bold uppercase tracking-widest text-slate-400">Password</label>
              <input 
                type="password" [(ngModel)]="user.password" name="password" 
                class="w-full bg-slate-50 border-2 border-transparent focus:border-[#ff4757] focus:bg-white rounded-2xl p-4 transition-all outline-none font-medium" 
                placeholder="••••••••" required
              >
            </div>

            <button 
              class="btn-primary w-full py-5 text-lg shadow-red-500/20 mt-4 disabled:opacity-50 disabled:shadow-none" 
              type="submit" [disabled]="!f.valid || isLoading">
              {{ isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up') }}
            </button>

            <div class="text-center pt-4">
              <button 
                type="button"
                (click)="isLogin = !isLogin" 
                class="text-sm font-bold text-slate-400 hover:text-[#ff4757] transition-colors cursor-pointer">
                {{ isLogin ? "New here? Create an account" : "Already have an account? Sign in" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  isLogin = true;
  isLoading = false;
  user = { email: '', password: '', full_name: '' };

  constructor(private auth: AuthService, private router: Router) { }

  onSubmit() {
    this.isLoading = true;
    if (this.isLogin) {
      this.auth.login(this.user).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.isLoading = false;
          alert('Login failed: ' + (err.error?.detail || 'Please check your credentials'));
        }
      });
    } else {
      this.auth.register(this.user).subscribe({
        next: () => {
          this.isLoading = false;
          alert('Registration successful! Now you can login.');
          this.isLogin = true;
        },
        error: (err) => {
          this.isLoading = false;
          alert('Registration failed: ' + (err.error?.detail || 'Try a different email'));
        }
      });
    }
  }
}
