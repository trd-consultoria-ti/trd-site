import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { DestroyRef, Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export interface UtmOrigin {
  readonly source: string;
  readonly medium: string;
}

const UTM_STORAGE_KEY = 'trd-utm-origin-v1';

@Injectable({ providedIn: 'root' })
export class UtmTrackingService {
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly origin = signal<UtmOrigin | null>(null);

  readonly originTag = computed<string>(() => {
    const current = this.origin();
    if (!current) {
      return '[Origem: site]';
    }
    if (current.source && current.medium) {
      return `[Origem: ${current.source}/${current.medium}]`;
    }
    const single = current.source || current.medium;
    return single ? `[Origem: ${single}]` : '[Origem: site]';
  });

  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const stored = this.readFromSession();
    if (stored) {
      this.origin.set(stored);
    }

    this.captureFromSearch(this.doc.defaultView?.location?.search ?? '');

    this.router.events
      .pipe(
        filter((ev): ev is NavigationEnd => ev instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((ev) => {
        const queryIdx = ev.urlAfterRedirects.indexOf('?');
        if (queryIdx !== -1) {
          const rawQuery = ev.urlAfterRedirects.slice(queryIdx).split('#')[0];
          this.captureFromSearch(rawQuery);
        } else {
          this.captureFromSearch(this.doc.defaultView?.location?.search ?? '');
        }
      });
  }

  private captureFromSearch(rawSearch: string): void {
    if (!rawSearch) {
      return;
    }

    const params = new URLSearchParams(rawSearch.startsWith('?') ? rawSearch : `?${rawSearch}`);
    if (!params.has('utm_source') && !params.has('utm_medium')) {
      return;
    }

    const source = this.sanitizeParam(params.get('utm_source'));
    const medium = this.sanitizeParam(params.get('utm_medium'));

    if (!source && !medium) {
      this.origin.set(null);
      this.clearSession();
      return;
    }

    const next: UtmOrigin = { source, medium };
    this.origin.set(next);
    this.writeToSession(next);
  }

  private sanitizeParam(value: string | null): string {
    if (!value || typeof value !== 'string') {
      return '';
    }

    const withoutControlOrBidi = value
      .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202F\u2060-\u206F\uFEFF]/g, '')
      .trim();

    if (/(?:javascript|vbscript|data|file|blob)\s*(?::|%3a)/i.test(withoutControlOrBidi)) {
      return '';
    }

    return withoutControlOrBidi
      .replace(/[^a-zA-Z0-9._-]/g, '')
      .replace(/\.{2,}/g, '.')
      .replace(/^[._-]+|[._-]+$/g, '')
      .slice(0, 40);
  }

  private readFromSession(): UtmOrigin | null {
    try {
      const storage = this.doc.defaultView?.sessionStorage;
      const raw = storage?.getItem(UTM_STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw) as Partial<UtmOrigin> | null;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        this.clearSession();
        return null;
      }
      const source = this.sanitizeParam(typeof parsed.source === 'string' ? parsed.source : null);
      const medium = this.sanitizeParam(typeof parsed.medium === 'string' ? parsed.medium : null);
      if (!source && !medium) {
        this.clearSession();
        return null;
      }
      return { source, medium };
    } catch {
      this.clearSession();
      return null;
    }
  }

  private writeToSession(origin: UtmOrigin): void {
    try {
      this.doc.defaultView?.sessionStorage?.setItem(UTM_STORAGE_KEY, JSON.stringify(origin));
    } catch {
      // Ignore storage quota or restricted WebView errors
    }
  }

  private clearSession(): void {
    try {
      this.doc.defaultView?.sessionStorage?.removeItem(UTM_STORAGE_KEY);
    } catch {
      // Ignore restricted WebView storage errors
    }
  }
}
