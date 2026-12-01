import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MessageService } from 'primeng/api';
import { AuthService } from '../services/auth.service';
import { HTTP_STATUS } from '../constants/http-status.const';

/**
 * Functional Global Error Interceptor for Customer Website:
 * - Catches 401 Unauthorized responses -> triggers logout and redirects to customer login
 * - Formats and displays global toast error messages via PrimeNG MessageService
 */
export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const messageService = inject(MessageService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorTitle = 'Request Failed';
      let errorMessage = 'An unexpected error occurred while communicating with the server.';

      switch (error.status) {
        case HTTP_STATUS.NETWORK_ERROR:
          errorTitle = 'Connection Error';
          errorMessage = 'Unable to reach the travel service. Please check your internet connection or server availability.';
          break;

        case HTTP_STATUS.UNAUTHORIZED:
          errorTitle = 'Session Expired';
          errorMessage = 'Your login session has expired. Please sign in again to continue.';
          authService.logout();
          router.navigate(['/auth/login'], {
            queryParams: { returnUrl: router.url }
          });
          break;

        case HTTP_STATUS.FORBIDDEN:
          errorTitle = 'Forbidden';
          errorMessage = 'You do not have permission to access this resource.';
          break;

        case HTTP_STATUS.NOT_FOUND:
          errorTitle = 'Not Found';
          errorMessage = error.error?.message || 'The requested tour or destination was not found.';
          break;

        case HTTP_STATUS.CONFLICT:
          errorTitle = 'Conflict';
          errorMessage = error.error?.message || 'The request conflicts with current server state.';
          break;

        case HTTP_STATUS.INTERNAL_SERVER_ERROR:
        case HTTP_STATUS.BAD_GATEWAY:
        case HTTP_STATUS.SERVICE_UNAVAILABLE:
        case HTTP_STATUS.GATEWAY_TIMEOUT:
          errorTitle = 'Server Unavailable';
          errorMessage = 'Our travel service is temporarily unavailable. Please try again shortly.';
          break;

        default:
          if (error.status >= 500) {
            errorTitle = 'Server Unavailable';
            errorMessage = 'Our travel service is temporarily unavailable. Please try again shortly.';
          } else if (error.error?.message) {
            errorMessage = error.error.message;
          }
          break;
      }

      messageService.add({
        severity: 'error',
        summary: errorTitle,
        detail: errorMessage,
        life: 5000
      });

      console.error(`[Web Global HTTP Error ${error.status}]:`, errorMessage, error);
      return throwError(() => error);
    })
  );
};
