import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Adicionar cabeçalhos comuns, como Content-Type ou Authorization
    const apiReq = request.clone({
      setHeaders: {
        'Content-Type': 'application/json'
      }
    });
    return next.handle(apiReq);
  }
}
