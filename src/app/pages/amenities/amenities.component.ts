
import {
  Component,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  inject
} from '@angular/core';

import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';

import { PHOTO } from '../../core/data/home.data';
import { ROOM_FEATURES } from '../../core/data/rooms.data';
import { AMENITIES } from '../../core/data/amenities.data';
import { Icon } from '../../shared/components/icon/icon.component';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';
import { Reveal } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-amenities',
  imports: [PageHero, Reveal, Icon],
  templateUrl: './amenities.component.html',
  styleUrl: './amenities.component.scss',
})
export class Amenities implements OnDestroy {
  readonly items = AMENITIES;
  readonly room = ROOM_FEATURES;
  readonly photo = PHOTO;

  selectedImage = '';
  selectedTitle = '';

  @ViewChild('lightboxTemplate')
  private lightboxTemplate!: TemplateRef<unknown>;

  private readonly overlay = inject(Overlay);
  private readonly viewContainerRef = inject(ViewContainerRef);

  private overlayRef?: OverlayRef;

  openImage(src: string, title: string): void {
    if (this.overlayRef) return;

    this.selectedImage = src;
    this.selectedTitle = title;

    this.overlayRef = this.overlay.create({
      hasBackdrop: false,
      width: '100vw',
      height: '100dvh',
      positionStrategy: this.overlay.position()
        .global()
        .top('0')
        .left('0'),
      scrollStrategy: this.overlay.scrollStrategies.block(),
      panelClass: 'amenity-lightbox-pane'
    });

    this.overlayRef.attach(
      new TemplatePortal(
        this.lightboxTemplate,
        this.viewContainerRef
      )
    );
  }

  closeImage(): void {
    this.overlayRef?.dispose();
    this.overlayRef = undefined;

    this.selectedImage = '';
    this.selectedTitle = '';
  }

  ngOnDestroy(): void {
    this.overlayRef?.dispose();
    this.overlayRef = undefined;
  }
}
