import {
  Component,
  HostListener,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';

import { SITE } from '../../core/data/site.data';
import { ROOMS, ROOM_FEATURES } from '../../core/data/rooms.data';
import { Icon } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-room-detail',
  imports: [RouterLink, Icon],
  templateUrl: './room-detail.component.html',
  styleUrl: './room-detail.component.scss',
})
export class RoomDetail {
  readonly slug = input.required<string>();

  readonly room = computed(() =>
    ROOMS.find((r) => r.slug === this.slug())
  );

  readonly active = linkedSignal(
    () => this.room()?.photos[0] ?? ''
  );

  readonly features = ROOM_FEATURES;
  readonly site = SITE;

  readonly lightboxOpen = signal(false);

  constructor() {
    const title = inject(Title);

    effect(() => {
      const r = this.room();

      if (r) {
        queueMicrotask(() =>
          title.setTitle(`${r.name} | ${SITE.name}`)
        );
      }
    });

    effect(() => {
      document.body.style.overflow = this.lightboxOpen()
        ? 'hidden'
        : '';
    });
  }

  selectImage(photo: string) {
    this.active.set(photo);
  }

  openLightbox(photo: string) {
    this.active.set(photo);
    this.lightboxOpen.set(true);
  }

  closeLightbox() {
    this.lightboxOpen.set(false);
  }

  moveLightbox(step: number) {
    const photos = this.room()?.photos ?? [];

    if (!photos.length) return;

    const current = photos.indexOf(this.active());
    const next = (current + step + photos.length) % photos.length;

    this.active.set(photos[next]);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    if (!this.lightboxOpen()) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.moveLightbox(-1);
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.moveLightbox(1);
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    }
  }
}