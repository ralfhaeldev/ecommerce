import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../../services/auth';
import { tap } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthServices);
  const router = inject(Router);
  return auth.isLoggedIn().pipe(
    tap((loggedIn) => {
      if (!loggedIn) router.navigate(['/auth/login']);
    })
  );
};
