import { Component } from '@angular/core';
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
export class Amenities {
  readonly items = AMENITIES;
  readonly room = ROOM_FEATURES;
  readonly photo = PHOTO;

  selectedImage = '';
  selectedTitle = '';

  openImage(src: string, title: string): void {
    this.selectedImage = src;
    this.selectedTitle = title;
    document.body.style.overflow = 'hidden';
  }

  closeImage(): void {
    this.selectedImage = '';
    this.selectedTitle = '';
    document.body.style.overflow = '';
  }
}

