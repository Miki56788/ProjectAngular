import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TrackService } from '../../../services/track.service';
import { GenreService } from '../../../services/genre.service';
import { ArtistService } from '../../../services/artist.service';
import { SeedService } from '../../../services/seed.service';
import { Track } from '../../../models/track.model';
import { Genre } from '../../../models/genre.model';
import { Artist } from '../../../models/artist.model';
import { MyFavoritesService } from '../../../services/my-favorites.service';
import { MyCartService } from '../../../services/my-cart.service';

@Component({
  selector: 'app-track-list',
  templateUrl: './track-list.component.html',
  styleUrls: ['./track-list.component.css']
})
export class TrackListComponent implements OnInit {
  tracks: Track[] = [];
  filteredTracks: Track[] = [];
  genres: Genre[] = [];
  artists: Artist[] = [];
  trackForm!: FormGroup;
  loading = false;
  submitting = false;
  error = '';
  success = '';
  editMode = false;
  currentTrackId: string | null = null;
  
  // Filter properties
  selectedArtistId: string = '';
  selectedGenreId: string = '';
  searchText: string = '';

  constructor(
    private trackService: TrackService,
    private genreService: GenreService,
    private artistService: ArtistService,
    private seedService: SeedService,
    private formBuilder: FormBuilder,
    public favorites: MyFavoritesService,
    private myCart: MyCartService
  ) { }

  async ngOnInit(): Promise<void> {
    this.trackForm = this.formBuilder.group({
      title: ['', Validators.required],
      artistId: ['', Validators.required],
      genreId: ['', Validators.required],
      duration: ['00:03:00'],
      release_date: [new Date().toISOString().split('T')[0]],
      audioUrl: ['']
    });
    
    // Seed the Blinding Lights track on component initialization
    try {
      await this.seedService.seedBlindingLights();
    } catch (error) {
      console.error('Error seeding track:', error);
    }
    
    this.loadTracks();
    this.loadGenres();
    this.loadArtists();
  }

  // Guest favorites
  isFavorite(id?: string): boolean {
    return !!(id && this.favorites.isFavorite(id));
  }

  toggleFavorite(track: Track): void {
    this.favorites.toggle(track);
  }

  addToCart(track: Track): void {
    this.myCart.add(track);
  }

  // convenience getter for easy access to form fields
  get f() { return this.trackForm.controls; }

  loadTracks(): void {
    this.loading = true;
    this.error = '';
    this.trackService.getTracks().subscribe({
      next: (tracks) => {
        this.tracks = tracks || [];
        this.applyFilters();
        this.loading = false;
        this.error = '';
      },
      error: (error) => {
        console.error('Error loading tracks:', error);
        this.loading = false;
        this.error = 'Failed to load tracks. Please try again later.';
      }
    });
  }

  loadGenres(): void {
    this.genreService.getGenres().subscribe({
      next: (genres) => {
        this.genres = genres || [];
      },
      error: (error) => {
        console.error('Error loading genres:', error);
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

  onSubmit(): void {
    this.success = '';
    this.error = '';
    
    if (this.trackForm.invalid) {
      return;
    }

    this.submitting = true;
    
    const track: Track = {
      title: this.trackForm.value.title,
      artistId: this.trackForm.value.artistId,
      genreId: this.trackForm.value.genreId,
      duration: this.trackForm.value.duration,
      release_date: this.trackForm.value.release_date,
      audioUrl: this.trackForm.value.audioUrl || undefined
    };
    
    if (this.editMode && this.currentTrackId) {
      this.trackService.updateTrack(this.currentTrackId, track)
        .then(() => {
          this.success = 'Track updated successfully!';
          this.loadTracks();
          this.resetForm();
          this.submitting = false;
        })
        .catch((error) => {
          this.error = 'Failed to update track. Please try again.';
          this.submitting = false;
          console.error('Track update error:', error);
        });
    } else {
      this.trackService.createTrack(track)
        .then(() => {
          this.success = 'Track created successfully!';
          this.loadTracks();
          this.resetForm();
          this.submitting = false;
        })
        .catch((error) => {
          this.error = 'Failed to create track. Please try again.';
          this.submitting = false;
          console.error('Track creation error:', error);
        });
    }
  }

  resetForm(): void {
    this.trackForm.reset({
      duration: '00:03:00',
      release_date: new Date().toISOString().split('T')[0],
      audioUrl: ''
    });
    this.editMode = false;
    this.currentTrackId = null;
  }

  getArtistName(artistId: string): string {
    const artist = this.artists.find(a => a.id === artistId);
    return artist ? artist.name : 'Unknown';
  }

  getGenreName(genreId: string): string {
    const genre = this.genres.find(g => g.id === genreId);
    return genre ? genre.name : 'N/A';
  }

  editTrack(track: Track): void {
    this.editMode = true;
    this.currentTrackId = track.id || null;
    this.trackForm.patchValue({
      title: track.title,
      artistId: track.artistId,
      genreId: track.genreId,
      duration: track.duration || '00:03:00',
      release_date: track.release_date,
      audioUrl: track.audioUrl || ''
    });
  }

  deleteTrack(id: string): void {
    if (confirm('Are you sure you want to delete this track?')) {
      this.trackService.deleteTrack(id)
        .then(() => {
          this.success = 'Track deleted successfully!';
          this.loadTracks();
        })
        .catch((error) => {
          this.error = 'Failed to delete track. Please try again.';
          console.error('Track delete error:', error);
        });
    }
  }

  applyFilters(): void {
    this.filteredTracks = this.tracks.filter(track => {
      // Filter by artist
      const matchesArtist = !this.selectedArtistId || track.artistId === this.selectedArtistId;
      
      // Filter by genre
      const matchesGenre = !this.selectedGenreId || track.genreId === this.selectedGenreId;
      
      // Filter by search text (case-insensitive substring match)
      const matchesSearch = !this.searchText || 
        track.title.toLowerCase().includes(this.searchText.toLowerCase());
      
      // Combine all filters with AND logic
      return matchesArtist && matchesGenre && matchesSearch;
    });
  }

  onArtistFilterChange(): void {
    this.applyFilters();
  }

  onGenreFilterChange(): void {
    this.applyFilters();
  }

  onSearchTextChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.selectedArtistId = '';
    this.selectedGenreId = '';
    this.searchText = '';
    this.applyFilters();
  }
} 