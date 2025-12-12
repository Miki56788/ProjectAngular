import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Firestore, CollectionReference, collection, collectionData, doc, docData, addDoc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Artist } from '../models/artist.model';

@Injectable({
  providedIn: 'root'
})
export class ArtistService {
  constructor(private firestore: Firestore) {}

  getArtists(): Observable<Artist[]> {
    const colRef = collection(this.firestore, 'artists') as CollectionReference<Artist>;
    return collectionData(colRef, { idField: 'id' }) as Observable<Artist[]>;
  }

  getArtist(id: string): Observable<Artist | undefined> {
    const ref = doc(this.firestore, `artists/${id}`) as any;
    return docData(ref, { idField: 'id' }) as Observable<Artist | undefined>;
  }

  createArtist(artist: Artist): Promise<any> {
    const artistData = { ...artist };
    delete artistData.id; // Remove id before saving
    const artistsRef = collection(this.firestore, 'artists');
    return addDoc(artistsRef, artistData);
  }

  updateArtist(id: string, artist: Artist): Promise<void> {
    const artistData = { ...artist };
    delete artistData.id; // Remove id before updating
    const artistRef = doc(this.firestore, `artists/${id}`);
    return updateDoc(artistRef, artistData as any);
  }

  deleteArtist(id: string): Promise<void> {
    const artistRef = doc(this.firestore, `artists/${id}`);
    return deleteDoc(artistRef);
  }
} 