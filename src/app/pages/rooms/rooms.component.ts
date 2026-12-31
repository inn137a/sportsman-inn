import { Component } from '@angular/core';
import { SITE } from '../../core/data/site.data';
import { PHOTO } from '../../core/data/home.data';
import { ROOMS } from '../../core/data/rooms.data';
import { RoomCard } from '../../shared/components/room-card/room-card.component';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';
import { Reveal } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-rooms',
  imports: [PageHero, Reveal, RoomCard],
  templateUrl: './rooms.component.html',
  styleUrl: './rooms.component.scss',
})
export class Rooms {
  readonly rooms = ROOMS;
  readonly photo = PHOTO;
  readonly site = SITE;
}
