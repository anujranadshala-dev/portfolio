import { HttpClient, httpResource } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URL } from './api-url';
import { ContactMessage, ContactResponse, Portfolio } from './models';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(API_URL);

  /** Signal-based resource: exposes value(), isLoading(), error(), reload(). */
  readonly portfolio = httpResource<Portfolio>(() => `${this.apiUrl}/portfolio`);

  sendContact(message: ContactMessage) {
    return this.http.post<ContactResponse>(`${this.apiUrl}/contact`, message);
  }
}
