import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const authGuard: CanActivateFn = () => {
  // Return true if we are able to access the page, otherwise give it a location to go
  // We need to determine if the user has a token, if not, route them to login

  const router = inject(Router)
  // Check auth service for token, if it exists we can pass through, otherwise go log in
  return inject(AuthService).token ? true : router.createUrlTree(['/login']);
};
