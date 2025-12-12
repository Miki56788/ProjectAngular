import { Component } from '@angular/core';
import { MyFavoritesService } from '../../../services/my-favorites.service';
import { Track } from '../../../models/track.model';

@Component({
  selector: 'app-my-favorites-page',
  templateUrl: './my-favorites-page.component.html',
  styleUrls: ['./my-favorites-page.component.css']
})
export class MyFavoritesPageComponent {
  favorites: Track[] = [];

  constructor(private favs: MyFavoritesService) {
    this.refresh();
  }

  refresh(): void {
    this.favorites = this.favs.getFavorites();
  }

  remove(id?: string): void {
    if (!id) return;
    this.favs.remove(id);
    this.refresh();
  }
}
