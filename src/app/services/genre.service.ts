import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Firestore, CollectionReference, collection, collectionData, addDoc, updateDoc, deleteDoc, doc } from '@angular/fire/firestore';
import { Genre } from '../models/genre.model';

@Injectable({
  providedIn: 'root'
})
export class GenreService {
  constructor(private firestore: Firestore) {}

  getGenres(): Observable<Genre[]> {
    const colRef = collection(this.firestore, 'genres') as CollectionReference<Genre>;
    return collectionData(colRef, { idField: 'id' }) as Observable<Genre[]>;
  }

  createGenre(genre: Genre): Promise<any> {
    const genreData = { ...genre };
    delete genreData.id;
    const genresRef = collection(this.firestore, 'genres');
    return addDoc(genresRef, genreData);
  }

  updateGenre(id: string, genre: Genre): Promise<void> {
    const genreData = { ...genre };
    delete genreData.id;
    const genreRef = doc(this.firestore, `genres/${id}`);
    return updateDoc(genreRef, genreData as any);
  }

  deleteGenre(id: string): Promise<void> {
    const genreRef = doc(this.firestore, `genres/${id}`);
    return deleteDoc(genreRef);
  }
} 