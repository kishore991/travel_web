import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageService } from '../utils/storage.service';
import { STORAGE_KEYS } from '../constants/storage-keys';

/**
 * Functional Header Get/Set Interceptor:
 * - Gets token from storage
 * - Sets Authorization Bearer and Content-Type headers on outgoing HTTP requests
 */
export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const storage = inject(StorageService);
  const token = storage.getItem<string>(STORAGE_KEYS.AUTH_TOKEN);

  let headersConfig: Record<string, string> = {
    'Accept': 'application/json'
  };

  if (!req.headers.has('Content-Type') && !(req.body instanceof FormData)) {
    headersConfig['Content-Type'] = 'application/json';
  }

  // Get and Set Authorization Bearer Token
  if (token) {
    headersConfig['Authorization'] = `Bearer ${token}`;
  }

  const modifiedReq = req.clone({
    setHeaders: headersConfig
  });

  return next(modifiedReq);
};

