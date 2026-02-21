import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map } from 'rxjs';

export const adminGuard: CanActivateFn = () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (auth.currentUser()?.is_admin) {
        return true;
    }

    // If we don't have the user yet (e.g. refresh), we might want to wait or redirect
    if (!localStorage.getItem('token')) {
        router.navigate(['/login']);
        return false;
    }

    // If token exists but user signal is null, the service's fetchMe in constructor will eventually set it.
    // For simplicity, we can redirect or let the fetchMe handle it.
    // A better way is to check the user signal:
    if (auth.currentUser()) {
        return auth.currentUser()?.is_admin || router.createUrlTree(['/']);
    }

    return true; // Let it load, the components will handle empty state or fetchMe will redirect on error
};
