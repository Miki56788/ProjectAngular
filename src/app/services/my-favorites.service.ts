import { Injectable } from '@angular/core';
import { Track } from '../models/track.model';

// Guest-friendly favorites (localStorage-only). Independent personal feature.
@Injectable({
  providedIn: 'root'
})
export class MyFavoritesService {
  private readonly storageKey = 'my_favorites_tracks';

  getFavorites(): Track[] {
    return this.load();
  }

  isFavorite(trackId: string): boolean {
    return this.load().some(t => t.id === trackId);
  }

  add(track: Track): void {
    if (!track.id) return;
    const next = this.upsert(track);
    this.save(next);
  }

  remove(trackId: string): void {
    const next = this.load().filter(t => t.id !== trackId);
    this.save(next);
  }

  toggle(track: Track): void {
    if (!track.id) return;
    if (this.isFavorite(track.id)) {
      this.remove(track.id);
    } else {
      this.add(track);
    }
  }

  private upsert(track: Track): Track[] {
    const current = this.load();
    if (current.find(t => t.id === track.id)) return current;
    const safe: Track = {
      id: track.id,
      title: track.title,
      artistId: track.artistId,
      genreId: track.genreId,
      audioUrl: track.audioUrl,
      duration: track.duration,
      release_date: track.release_date
    };
    return [...current, safe];
  }

  private load(): Track[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private save(list: Track[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(list));
  }
}
