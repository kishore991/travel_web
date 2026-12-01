import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../services/auth.service';
import { LoadingService } from '../../services/loading.service';
import { HTTP_STATUS } from '../constants/http-status.const';


export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const messageService = inject(MessageService);
  const loadingService = inject(LoadingService);

  loadingService.show();

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorTitle = 'API Error';
      let errorMessage = 'An unexpected server error occurred.';

      switch (error.status) {
        case HTTP_STATUS.NETWORK_ERROR:
          errorTitle = 'Network Error';
          errorMessage = 'Unable to connect to the backend server. Please verify the API is running on localhost:3000.';
          break;

        case HTTP_STATUS.BAD_REQUEST:
          errorTitle = 'Invalid Request';
          errorMessage = error.error?.message || 'The server could not process the submitted data.';
          break;

        case HTTP_STATUS.UNAUTHORIZED:
          errorTitle = 'Session Expired';
          errorMessage = 'Your administrative session has expired. Please sign in again.';
          authService.logout();
          router.navigate(['/login'], {
            queryParams: { returnUrl: router.url }
          });
          break;

        case HTTP_STATUS.FORBIDDEN:
          errorTitle = 'Access Denied';
          errorMessage = 'You do not have administrative permission to perform this action.';
          break;

        case HTTP_STATUS.NOT_FOUND:
          errorTitle = 'Resource Not Found';
          errorMessage = error.error?.message || 'The requested resource could not be found.';
          break;

        case HTTP_STATUS.CONFLICT:
          errorTitle = 'Conflict Detected';
          errorMessage = error.error?.message || 'A conflicting record already exists with these details.';
          break;

        case HTTP_STATUS.INTERNAL_SERVER_ERROR:
        case HTTP_STATUS.BAD_GATEWAY:
        case HTTP_STATUS.SERVICE_UNAVAILABLE:
        case HTTP_STATUS.GATEWAY_TIMEOUT:
          errorTitle = `Server Error (${error.status})`;
          errorMessage = 'The backend server encountered an internal error. Please try again later.';
          break;

        default:
          if (error.status >= 500) {
            errorTitle = `Server Error (${error.status})`;
            errorMessage = 'The backend server encountered an internal error. Please try again later.';
          } else if (error.error?.message) {
            errorMessage = error.error.message;
          }
          break;
      }

      // Display global toast notification
      messageService.add({
        severity: 'error',
        summary: errorTitle,
        detail: errorMessage,
        life: 5000
      });

      console.error(`[Global HTTP Error ${error.status}]:`, errorMessage, error);
      return throwError(() => error);
    }),
    finalize(() => {
      loadingService.hide();
    })
  );
};
