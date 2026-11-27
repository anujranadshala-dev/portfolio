import { InjectionToken } from '@angular/core';

/**
 * Base URL of the FastAPI backend.
 * In dev, `/api` is proxied to http://localhost:8000 (see proxy.conf.json).
 * In production, serve the API on the same domain under /api, or override this token.
 */
export const API_URL = new InjectionToken<string>('API_URL', {
  providedIn: 'root',
  factory: () => '/api',
});
