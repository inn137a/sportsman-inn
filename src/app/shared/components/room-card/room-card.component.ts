import { Component, HostListener, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../../core/data/site.data';
import { Room } from '../../../core/models/room.model';
import { Icon } from '../icon/icon.component';

@Component({
  selector: 'app-room-card',
  imports: [RouterLink, Icon],
  templateUrl: './room-card.component.html',
  styleUrl: './room-card.component.scss',
})
export class RoomCard {
  readonly room = input.required<Room>();
  readonly site = SITE;
  readonly i = signal(0);

  readonly lightboxOpen = signal(false);
  readonly lightboxIndex = signal(0);

  move(step: number) {
    const n = this.room().photos.length;
    this.i.update(v => (v + step + n) % n);
  }

  onImageKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.move(-1);
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.move(1);
    }
  }

  openLightbox(index: number) {
    this.lightboxIndex.set(index);
    this.lightboxOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.lightboxOpen.set(false);
    document.body.style.overflow = '';
  }

  lightboxMove(event: MouseEvent, step: number) {
    event.stopPropagation();

    const n = this.room().photos.length;
    this.lightboxIndex.update(v => (v + step + n) % n);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    if (!this.lightboxOpen()) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.lightboxIndex.update(v =>
        (v - 1 + this.room().photos.length) % this.room().photos.length
      );
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.lightboxIndex.update(v =>
        (v + 1) % this.room().photos.length
      );
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    }
  }
}