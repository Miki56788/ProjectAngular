import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Firestore, CollectionReference, collection, collectionData, doc, docData, addDoc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Track } from '../models/track.model';

@Injectable({
  providedIn: 'root'
})
export class TrackService {
  constructor(private firestore: Firestore) {}

  getTracks(): Observable<Track[]> {
    const colRef = collection(this.firestore, 'tracks') as CollectionReference<Track>;
    return collectionData(colRef, { idField: 'id' }) as Observable<Track[]>;
  }

  getTrack(id: string): Observable<Track | undefined> {
    const ref = doc(this.firestore, `tracks/${id}`);
    return docData(ref, { idField: 'id' }) as Observable<Track | undefined>;
  }

  createTrack(track: Track): Promise<any> {
    const trackData = { ...track };
    delete trackData.id; // Remove id before saving
    const tracksRef = collection(this.firestore, 'tracks');
    return addDoc(tracksRef, trackData);
  }

  updateTrack(id: string, track: Track): Promise<void> {
    const trackData = { ...track };
    delete trackData.id; // Remove id before updating
    const trackRef = doc(this.firestore, `tracks/${id}`);
    return updateDoc(trackRef, trackData as any);
  }

  deleteTrack(id: string): Promise<void> {
    const trackRef = doc(this.firestore, `tracks/${id}`);
    return deleteDoc(trackRef);
  }
} 