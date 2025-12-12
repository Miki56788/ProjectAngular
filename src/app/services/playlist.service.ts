import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Firestore, CollectionReference, collection, collectionData, doc, docData, addDoc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Playlist } from '../models/playlist.model';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  constructor(private firestore: Firestore) {}

  getPlaylists(): Observable<Playlist[]> {
    const colRef = collection(this.firestore, 'playlists') as CollectionReference<Playlist>;
    return collectionData(colRef, { idField: 'id' }) as Observable<Playlist[]>;
  }

  getPlaylist(id: string): Observable<Playlist | undefined> {
    const ref = doc(this.firestore, `playlists/${id}`) as any;
    return docData(ref, { idField: 'id' }) as Observable<Playlist | undefined>;
  }

  createPlaylist(playlist: Playlist): Promise<any> {
    const playlistData = { ...playlist };
    delete playlistData.id; // Remove id before saving
    const playlistsRef = collection(this.firestore, 'playlists');
    return addDoc(playlistsRef, playlistData);
  }

  updatePlaylist(id: string, playlist: Playlist): Promise<void> {
    const playlistData = { ...playlist };
    delete playlistData.id; // Remove id before updating
    const playlistRef = doc(this.firestore, `playlists/${id}`);
    return updateDoc(playlistRef, playlistData as any);
  }

  deletePlaylist(id: string): Promise<void> {
    const playlistRef = doc(this.firestore, `playlists/${id}`);
    return deleteDoc(playlistRef);
  }
} 