import { Injectable } from '@angular/core';
import { Track } from '../models/track.model';

// Guest-friendly cart/playlist stored in localStorage
@Injectable({
  providedIn: 'root'
})
export class MyCartService {
  private readonly storageKey = 'my_cart_tracks';

  getCart(): Track[] {
    return this.load();
  }

  add(track: Track): void {
    if (!track.id) return;
    const current = this.load();
    if (!current.find(t => t.id === track.id)) {
      const safe: Track = {
        id: track.id,
        title: track.title,
        artistId: track.artistId,
        genreId: track.genreId,
        audioUrl: track.audioUrl,
        duration: track.duration,
        release_date: track.release_date
      };
      this.save([...current, safe]);
    }
  }

  remove(trackId: string): void {
    this.save(this.load().filter(t => t.id !== trackId));
  }

  clear(): void {
    this.save([]);
  }

  count(): number {
    return this.load().length;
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
