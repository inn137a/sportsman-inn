
import {
  Component,
  ElementRef,
  Injector,
  OnDestroy,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import { PHOTO } from '../../core/data/home.data';
import { GALLERY } from '../../core/data/gallery.data';
import { Icon } from '../../shared/components/icon/icon.component';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';
import { Reveal } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-gallery',
  imports: [PageHero, Reveal, Icon],
  host: { '(document:keydown)': 'key($event)' },
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class Gallery implements OnDestroy {
  private readonly injector = inject(Injector);

  readonly viewer = viewChild<ElementRef<HTMLElement>>('viewer');

  readonly image = PHOTO.lighthouse;
  readonly cats = ['All', 'Property', 'Rooms'];

  readonly cat = signal('All');
  readonly open = signal<number | null>(null);

  private previousOverflow = '';
  private previewTrigger: HTMLElement | null = null;

  readonly shown = computed(() =>
    GALLERY.filter(
      (g) => this.cat() === 'All' || g.cat === this.cat(),
    ),
  );

  openPhoto(index: number, event: MouseEvent) {
    if (this.open() === null) {
      this.previousOverflow = document.body.style.overflow;
      this.previewTrigger = event.currentTarget as HTMLElement;
    }

    this.open.set(index);
    document.body.style.overflow = 'hidden';

    afterNextRender(
      () => this.viewer()?.nativeElement.focus(),
      { injector: this.injector },
    );
  }

  closeViewer() {
    if (this.open() === null) return;

    this.open.set(null);
    document.body.style.overflow = this.previousOverflow;

    afterNextRender(
      () => {
        this.previewTrigger?.focus();
        this.previewTrigger = null;
      },
      { injector: this.injector },
    );
  }

  move(step: number, event?: Event) {
    event?.stopPropagation();

    const n = this.shown().length;

    if (n === 0) return;

    this.open.update((i) =>
      i === null ? i : (i + step + n) % n,
    );
  }

  key(event: KeyboardEvent) {
    if (this.open() === null) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeViewer();
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.move(-1);
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.move(1);
    }
  }

  onViewerKeydown(event: KeyboardEvent) {
    if (event.key !== 'Tab') return;

    const dialog = this.viewer()?.nativeElement;

    if (!dialog) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );

    if (!focusable.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (
      event.shiftKey &&
      (document.activeElement === first ||
        document.activeElement === dialog)
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  }

  ngOnDestroy() {
    document.body.style.overflow = this.previousOverflow;
  }
}
