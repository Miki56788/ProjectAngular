import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, query, where } from '@angular/fire/firestore';
import { from, of } from 'rxjs';
import { map, switchMap, take } from 'rxjs/operators';
import { GenreService } from './genre.service';
import { ArtistService } from './artist.service';
import { TrackService } from './track.service';

@Injectable({
  providedIn: 'root'
})
export class SeedService {
  constructor(
    private firestore: Firestore,
    private genreService: GenreService,
    private artistService: ArtistService,
    private trackService: TrackService
  ) { }

  seedBlindingLights(): void {
    console.log('Starting seed process for Blinding Lights track...');

    const genresRef = collection(this.firestore, 'genres');
    const artistsRef = collection(this.firestore, 'artists');
    const tracksRef = collection(this.firestore, 'tracks');

    const popQuery = query(genresRef, where('name', '==', 'Pop'));

    collectionData(popQuery, { idField: 'id' }).pipe(
      take(1),
      switchMap((genres: any[]) => {
        const genreId$ = genres.length
          ? of(genres[0].id as string)
          : from(this.genreService.createGenre({
              name: 'Pop',
              description: 'Popular music genre'
            })).pipe(map(g => g.id as string));
        return genreId$;
      }),
      switchMap((popGenreId: string) => {
        const weekndQuery = query(artistsRef, where('name', '==', 'The Weeknd'));
        return collectionData(weekndQuery, { idField: 'id' }).pipe(
          take(1),
          switchMap((artists: any[]) => {
            const artistId$ = artists.length
              ? of(artists[0].id as string)
              : from(this.artistService.createArtist({
                  name: 'The Weeknd',
                  biography: 'Canadian singer, songwriter, and record producer'
                })).pipe(map(a => a.id as string));
            return artistId$;
          }),
          map(weekndArtistId => ({ popGenreId, weekndArtistId }))
        );
      }),
      switchMap(({ popGenreId, weekndArtistId }) => {
        const trackQuery = query(tracksRef, where('title', '==', 'Blinding Lights'));
        return collectionData(trackQuery, { idField: 'id' }).pipe(
          take(1),
          switchMap((tracks: any[]) => {
            if (tracks.length > 0) {
              console.log('Blinding Lights track already exists.');
              return of(null);
            }
            return from(this.trackService.createTrack({
              title: 'Blinding Lights',
              artistId: weekndArtistId,
              genreId: popGenreId,
              duration: '00:03:20',
              release_date: '2020-03-20',
              audioUrl: 'http://localhost:8000/media/tracks/Weeknd_-_Blinding_Lights.mp3'
            })).pipe(map(() => null));
          })
        );
      })
    ).subscribe({
      next: () => console.log('Seed process completed successfully!'),
      error: (err) => console.error('Error during seed process:', err)
    });
  }
}

