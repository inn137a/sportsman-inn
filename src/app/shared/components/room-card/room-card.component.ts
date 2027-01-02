
import {
  Component,
  HostListener,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  inject,
  input,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';

import { SITE } from '../../../core/data/site.data';
import { Room } from '../../../core/models/room.model';
import { Icon } from '../icon/icon.component';

@Component({
  selector: 'app-room-card',
  imports: [RouterLink, Icon],
  templateUrl: './room-card.component.html',
  styleUrl: './room-card.component.scss',
})
export class RoomCard implements OnDestroy {
  readonly room = input.required<Room>();
  readonly site = SITE;
  readonly i = signal(0);

  readonly lightboxOpen = signal(false);
  readonly lightboxIndex = signal(0);

  @ViewChild('lightboxTemplate')
  private lightboxTemplate!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly viewContainerRef = inject(ViewContainerRef);

  private overlayRef?: OverlayRef;

  move(step: number) {
    const n = this.room().photos.length;
    if (!n) return;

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
    if (this.lightboxOpen()) return;

    this.lightboxIndex.set(index);
    this.lightboxOpen.set(true);

    this.overlayRef = this.overlay.create({
      hasBackdrop: false,
      width: '100vw',
      height: '100dvh',
      positionStrategy: this.overlay.position()
        .global()
        .top('0')
        .left('0'),
      scrollStrategy: this.overlay.scrollStrategies.block(),
      panelClass: 'room-lightbox-pane'
    });

    this.overlayRef.attach(
      new TemplatePortal(
        this.lightboxTemplate,
        this.viewContainerRef
      )
    );
  }

  closeLightbox() {
    if (!this.lightboxOpen()) return;

    this.lightboxOpen.set(false);

    this.overlayRef?.dispose();
    this.overlayRef = undefined;
  }

  lightboxMove(event: MouseEvent, step: number) {
    event.stopPropagation();

    const n = this.room().photos.length;
    if (!n) return;

    this.lightboxIndex.update(v => (v + step + n) % n);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    if (!this.lightboxOpen()) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();

      const n = this.room().photos.length;
      if (n) {
        this.lightboxIndex.update(v => (v - 1 + n) % n);
      }
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();

      const n = this.room().photos.length;
      if (n) {
        this.lightboxIndex.update(v => (v + 1) % n);
      }
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    }
  }

  ngOnDestroy() {
    this.overlayRef?.dispose();
  }
}
