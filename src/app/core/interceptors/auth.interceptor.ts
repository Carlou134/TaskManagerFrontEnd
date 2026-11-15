import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { LoginService } from '../services/login/login.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const loginService = inject(LoginService);
  const router = inject(Router);
  const token = loginService.getToken();

  if(token){
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    })
  }

  return next(req).pipe(
    catchError((error: unknown) => {
      // A 401 on the login endpoint means bad credentials: let the login page handle it.
      const isLoginRequest = req.url.endsWith('/auth/login');

      if (error instanceof HttpErrorResponse && error.status === 401 && !isLoginRequest) {
        loginService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
