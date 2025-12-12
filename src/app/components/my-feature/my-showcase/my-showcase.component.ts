import { Component, OnInit } from '@angular/core';
import { MyExternalApiService, MyExternalItem } from '../../../services/my-external-api.service';
import { MyFavoritesService } from '../../../services/my-favorites.service';
import { Track } from '../../../models/track.model';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

interface ApiListItem {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
}

@Component({
  selector: 'app-my-showcase',
  templateUrl: './my-showcase.component.html',
  styleUrls: ['./my-showcase.component.css']
})
export class MyShowcaseComponent implements OnInit {
  apiItems$: Observable<ApiListItem[]> = of([]);
  favorites: Track[] = this.favoritesService.getFavorites();
  selectedItem: ApiListItem | null = null;
  searchTerm = 'k-pop';

  // Upload
  previewDataUrl: string | null = null;
  uploadInfo = '';

  constructor(
    private myApi: MyExternalApiService,
    private favoritesService: MyFavoritesService
  ) {}

  ngOnInit(): void {
    this.loadList();
    this.favorites = this.favoritesService.getFavorites();
  }

  loadList(): void {
    this.apiItems$ = this.myApi.getList(this.searchTerm).pipe(
      map(resp => (resp?.results || []).map((r: any) => ({
        id: String(r.trackId ?? r.collectionId ?? r.artistId ?? r.trackName),
        title: r.trackName || r.collectionName || r.artistName || 'Unknown',
        subtitle: r.artistName,
        image: r.artworkUrl100
      }) as ApiListItem))
    );
  }

  showDetails(item: ApiListItem): void {
    this.selectedItem = item;
    // fire-and-forget detail lookup to demonstrate getDetails()
    this.myApi.getDetails(item.id).subscribe();
  }

  addToFavorites(item: ApiListItem): void {
    this.favoritesService.add({
      id: item.id,
      title: item.title,
      artistId: item.subtitle || '',
      genreId: '',
      audioUrl: item.image,
      duration: '',
      release_date: ''
    });
    this.favorites = this.favoritesService.getFavorites();
  }

  removeFavorite(id: string): void {
    this.favoritesService.remove(id);
    this.favorites = this.favoritesService.getFavorites();
  }

  // Upload feature (local preview)
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      this.previewDataUrl = reader.result as string;
      this.uploadInfo = `Selected: ${file.name} (${Math.round(file.size / 1024)} KB)`;
    };
    reader.readAsDataURL(file);
  }
}
