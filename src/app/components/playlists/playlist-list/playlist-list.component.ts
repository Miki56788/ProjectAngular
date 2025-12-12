import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PlaylistService } from '../../../services/playlist.service';
import { TrackService } from '../../../services/track.service';
import { ArtistService } from '../../../services/artist.service';
import { AuthService } from '../../../services/auth.service';
import { Playlist } from '../../../models/playlist.model';
import { Track } from '../../../models/track.model';
import { Artist } from '../../../models/artist.model';

@Component({
  selector: 'app-playlist-list',
  templateUrl: './playlist-list.component.html',
  styleUrls: ['./playlist-list.component.css']
})
export class PlaylistListComponent implements OnInit {
  playlists: Playlist[] = [];
  tracks: Track[] = [];
  artists: Artist[] = [];
  playlistForm!: FormGroup;
  loading = false;
  submitting = false;
  error = '';
  success = '';
  selectedTracks: string[] = [];
  currentUserId: string | null = null;
  editMode = false;
  currentPlaylistId: string | null = null;

  constructor(
    private playlistService: PlaylistService,
    private trackService: TrackService,
    private artistService: ArtistService,
    private authService: AuthService,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.playlistForm = this.formBuilder.group({
      name: ['', Validators.required],
      description: [''],
      isPublic: [true]
    });
    
    this.authService.getCurrentUserId().subscribe(uid => {
      this.currentUserId = uid;
    });
    
    this.loadPlaylists();
    this.loadTracks();
    this.loadArtists();
  }

  // convenience getter for easy access to form fields
  get f() { return this.playlistForm.controls; }

  loadPlaylists(): void {
    this.loading = true;
    this.error = '';
    this.playlistService.getPlaylists().subscribe({
      next: (playlists) => {
        this.playlists = playlists || [];
        this.loading = false;
        this.error = '';
      },
      error: (error) => {
        console.error('Error loading playlists:', error);
        this.loading = false;
        this.error = 'Failed to load playlists. Please try again later.';
      }
    });
  }

  loadTracks(): void {
    this.trackService.getTracks().subscribe({
      next: (tracks) => {
        this.tracks = tracks || [];
      },
      error: (error) => {
        console.error('Error loading tracks:', error);
      }
    });
  }

  loadArtists(): void {
    this.artistService.getArtists().subscribe({
      next: (artists) => {
        this.artists = artists || [];
      },
      error: (error) => {
        console.error('Error loading artists:', error);
      }
    });
  }

  getArtistName(artistId: string): string {
    const artist = this.artists.find(a => a.id === artistId);
    return artist ? artist.name : 'Unknown';
  }

  getTrackTitle(trackId: string): string {
    const track = this.tracks.find(t => t.id === trackId);
    return track ? track.title : 'Unknown track';
  }

  toggleTrackSelection(trackId: string): void {
    const index = this.selectedTracks.indexOf(trackId);
    if (index !== -1) {
      this.selectedTracks.splice(index, 1);
    } else {
      this.selectedTracks.push(trackId);
    }
  }

  isTrackSelected(trackId: string): boolean {
    return this.selectedTracks.includes(trackId);
  }

  onSubmit(): void {
    this.success = '';
    this.error = '';
    
    if (this.playlistForm.invalid) {
      return;
    }

    if (this.selectedTracks.length === 0) {
      this.error = 'Please select at least one track for your playlist';
      return;
    }

    if (!this.currentUserId) {
      this.error = 'You must be logged in to create a playlist.';
      return;
    }

    this.submitting = true;
    
    const playlist: Playlist = {
      userId: this.currentUserId,
      name: this.playlistForm.value.name,
      description: this.playlistForm.value.description,
      isPublic: this.playlistForm.value.isPublic,
      trackIds: this.selectedTracks
    };
    
    if (this.editMode && this.currentPlaylistId) {
      this.playlistService.updatePlaylist(this.currentPlaylistId, playlist)
        .then(() => {
          this.success = 'Playlist updated successfully!';
          this.loadPlaylists();
          this.resetForm();
          this.submitting = false;
        })
        .catch(() => {
          this.error = 'Failed to update playlist. Please try again.';
          this.submitting = false;
        });
    } else {
      this.playlistService.createPlaylist(playlist)
        .then(() => {
          this.success = 'Playlist created successfully!';
          this.loadPlaylists();
          this.resetForm();
          this.submitting = false;
        })
        .catch(() => {
          this.error = 'Failed to create playlist. Please try again.';
          this.submitting = false;
        });
    }
  }

  resetForm(): void {
    this.playlistForm.reset({
      isPublic: true
    });
    this.selectedTracks = [];
    this.editMode = false;
    this.currentPlaylistId = null;
  }

  editPlaylist(playlist: Playlist): void {
    this.editMode = true;
    this.currentPlaylistId = playlist.id || null;
    this.selectedTracks = [...(playlist.trackIds || [])];
    this.playlistForm.patchValue({
      name: playlist.name,
      description: playlist.description || '',
      isPublic: playlist.isPublic
    });
  }

  deletePlaylist(id: string): void {
    if (confirm('Are you sure you want to delete this playlist?')) {
      this.playlistService.deletePlaylist(id)
        .then(() => {
          this.success = 'Playlist deleted successfully!';
          this.loadPlaylists();
        })
        .catch(() => {
          this.error = 'Failed to delete playlist. Please try again.';
        });
    }
  }
} 