import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
} from '@angular/router';
import { SITE } from '../../../core/data/site.data';

@Component({
  selector: 'app-loader',
  template: `
    @if (loading()) {
      <div class="loader" role="status" aria-label="Loading">
        <img [src]="logo" alt="Sportsman Inn" />
        <span class="ring"></span>
      </div>
    }
  `,
  styles: `
    .loader {
      position: fixed;
      inset: 0;
      z-index: 100000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      background: #faf7f0;
    }

    .ring {
      width: 56px;
      height: 56px;
      border: 5px solid #e8f1f4;
      border-top-color: #f5b82e;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    img {
width: min(130px, 40vw);
      height: auto;
      animation: pulse 1.4s ease-in-out infinite;
    }

    @keyframes pulse {
      50% {
        scale: 1.06;
      }
    }

    @keyframes spin {
      to {
        rotate: 360deg;
      }
    }
  `,
})
export class Loader {
  readonly logo = SITE.logo;
  readonly loading = signal(true);
  private timer?: ReturnType<typeof setTimeout>;
  private firstLoad = true;

  constructor() {
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          clearTimeout(this.timer);
          // Page changes: show the loader only if the page is slow.
          if (!this.firstLoad) {
            this.timer = setTimeout(() => this.loading.set(true), 300);
          }
        } else if (
          event instanceof NavigationEnd ||
          event instanceof NavigationCancel ||
          event instanceof NavigationError
        ) {
          clearTimeout(this.timer);
          if (this.firstLoad) {
            this.firstLoad = false;
            // First visit: keep the logo on screen for a moment.
            this.timer = setTimeout(() => this.loading.set(false), 1200);
          } else {
            this.loading.set(false);
          }
        }
      });
  }
}
