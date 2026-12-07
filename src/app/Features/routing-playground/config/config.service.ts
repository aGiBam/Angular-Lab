import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpContext, HttpContextToken } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';
import {
  AppRuntimeConfig,
  DEFAULT_APP_CONFIG,
  isAppRuntimeConfig,
  validateAppConfig,
} from './app-config.model';

export type ConfigLoadStatus = 'idle' | 'loading' | 'loaded' | 'fallback-error' | 'server-default';

export const BYPASS_API_BASE_URL = new HttpContextToken<boolean>(() => false);

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly _config = signal<AppRuntimeConfig>(DEFAULT_APP_CONFIG);
  private readonly _status = signal<ConfigLoadStatus>('idle');
  private readonly _error = signal<string | null>(null);
  private readonly _validationErrors = signal<string[]>([]);
  private readonly _sourceUrl = signal<string>('/config.json');

  readonly config = this._config.asReadonly();
  readonly status = this._status.asReadonly();
  readonly error = this._error.asReadonly();
  readonly validationErrors = this._validationErrors.asReadonly();
  readonly sourceUrl = this._sourceUrl.asReadonly();

  loadConfig(url = '/config.json'): Observable<AppRuntimeConfig> {
    this._sourceUrl.set(url);

    if (!isPlatformBrowser(this.platformId)) {
      this._config.set(DEFAULT_APP_CONFIG);
      this._status.set('server-default');
      this._error.set(null);
      this._validationErrors.set([]);
      return of(DEFAULT_APP_CONFIG);
    }

    this._status.set('loading');
    this._error.set(null);
    this._validationErrors.set([]);

    return this.http
      .get<unknown>(url, {
        context: new HttpContext().set(BYPASS_API_BASE_URL, true),
      })
      .pipe(
        map((raw) => {
          const validation = validateAppConfig(raw);
          if (!validation.valid || !isAppRuntimeConfig(raw)) {
            this._validationErrors.set(validation.errors);
            throw new Error(`Invalid runtime configuration schema from "${url}".`);
          }

          return {
            ...DEFAULT_APP_CONFIG,
            ...raw,
            features: {
              ...DEFAULT_APP_CONFIG.features,
              ...raw.features,
            },
          };
        }),
        tap((validatedConfig) => {
          this._config.set(validatedConfig);
          this._status.set('loaded');
          this._error.set(null);
        }),
        catchError((err: unknown) => {
          const message =
            err instanceof Error ? err.message : `Failed to load config from "${url}".`;
          this._config.set(DEFAULT_APP_CONFIG);
          this._status.set('fallback-error');
          this._error.set(message);
          return of(DEFAULT_APP_CONFIG);
        }),
      );
  }
}
