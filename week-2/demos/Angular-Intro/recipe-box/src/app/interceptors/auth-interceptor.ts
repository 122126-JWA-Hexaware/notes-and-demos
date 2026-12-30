import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';

/*
Interceptors will intercept each outgoing HTTP request and slap on our token if it exists
Everything else remains untouched
*/

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  // Let's get the token from the auth service
  const token = inject(AuthService).token
  if (!token){
    // No token? Nothing to addd, send request as is
    return next(req)
  }

  // Requests are read only so we need to clone it and add on a header
  return next(req.clone({setHeaders: {Authorization: `Bearer ${token}`}}));
  // Slaps on a header with 'Bearer token-info" on every outgoing request, provided we have a token
};
