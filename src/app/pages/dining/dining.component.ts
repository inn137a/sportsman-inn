import { Component } from '@angular/core';
import { PHOTO } from '../../core/data/home.data';
import { DINING } from '../../core/data/dining.data';
import { PlaceList } from '../../shared/components/place-list/place-list.component';

@Component({
  selector: 'app-dining',
  imports: [PlaceList],
  templateUrl: './dining.component.html',
})
export class Dining {
  readonly places = DINING;
  readonly photo = PHOTO;
readonly heroImage = PHOTO.dining;
}
