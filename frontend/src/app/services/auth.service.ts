import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../models/food.model';
import { tap, switchMap, catchError, throwError, of, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:8000/api/auth';
    currentUser = signal<User | null>(null);

    constructor(private http: HttpClient, private router: Router) {
        this.checkUser();
    }

    login(credentials: any) {
        const formData = new FormData();
        formData.append('username', credentials.email);
        formData.append('password', credentials.password);

        return this.http.post<any>(`${this.apiUrl}/login`, formData).pipe(
            tap(res => localStorage.setItem('token', res.access_token)),
            // Use delay or just ensure FetchMe is called after the tap
            switchMap(() => this.fetchMe())
        );
    }

    register(user: any) {
        return this.http.post(`${this.apiUrl}/register`, user);
    }

    fetchMe(): Observable<User | null> {
        const token = localStorage.getItem('token');
        if (!token) return of(null);

        return this.http.get<User>(`${this.apiUrl}/me`).pipe(
            tap(user => this.currentUser.set(user)),
            catchError(err => {
                this.logout();
                return throwError(() => err);
            })
        );
    }

    logout() {
        localStorage.removeItem('token');
        this.currentUser.set(null);
        this.router.navigate(['/login']);
    }

    private checkUser() {
        if (localStorage.getItem('token')) {
            this.fetchMe().subscribe();
        }
    }
}
