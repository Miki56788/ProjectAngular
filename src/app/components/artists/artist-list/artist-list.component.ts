import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArtistService } from '../../../services/artist.service';
import { Artist } from '../../../models/artist.model';

@Component({
  selector: 'app-artist-list',
  templateUrl: './artist-list.component.html',
  styleUrls: ['./artist-list.component.css']
})
export class ArtistListComponent implements OnInit {
  artists: Artist[] = [];
  artistForm!: FormGroup;
  loading = false;
  submitting = false;
  error = '';
  success = '';
  editMode = false;
  currentArtistId: string | null = null;

  constructor(
    private artistService: ArtistService,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.artistForm = this.formBuilder.group({
      name: ['', Validators.required],
      biography: ['']
    });
    
    this.loadArtists();
  }

  // convenience getter for easy access to form fields
  get f() { return this.artistForm.controls; }

  loadArtists(): void {
    this.loading = true;
    this.error = '';
    this.artistService.getArtists().subscribe({
      next: (artists) => {
        this.artists = artists || [];
        this.loading = false;
        this.error = '';
      },
      error: (error) => {
        console.error('Error loading artists:', error);
        this.loading = false;
        this.error = 'Failed to load artists. Please try again later.';
      }
    });
  }

  onSubmit(): void {
    this.success = '';
    this.error = '';
    
    if (this.artistForm.invalid) {
      return;
    }

    this.submitting = true;
    
    if (this.editMode && this.currentArtistId) {
      this.artistService.updateArtist(this.currentArtistId, this.artistForm.value)
        .then(() => {
          this.success = 'Artist updated successfully!';
          this.loadArtists();
          this.resetForm();
          this.submitting = false;
        })
        .catch(() => {
          this.error = 'Failed to update artist. Please try again.';
          this.submitting = false;
        });
    } else {
      this.artistService.createArtist(this.artistForm.value)
        .then(() => {
          this.success = 'Artist created successfully!';
          this.loadArtists();
          this.resetForm();
          this.submitting = false;
        })
        .catch(() => {
          this.error = 'Failed to create artist. Please try again.';
          this.submitting = false;
        });
    }
  }

  resetForm(): void {
    this.artistForm.reset();
    this.editMode = false;
    this.currentArtistId = null;
  }

  editArtist(artist: Artist): void {
    this.editMode = true;
    this.currentArtistId = artist.id || null;
    this.artistForm.patchValue({
      name: artist.name,
      biography: artist.biography || ''
    });
  }

  deleteArtist(id: string): void {
    if (confirm('Are you sure you want to delete this artist?')) {
      this.artistService.deleteArtist(id)
        .then(() => {
          this.success = 'Artist deleted successfully!';
          this.loadArtists();
        })
        .catch(() => {
          this.error = 'Failed to delete artist. Please try again.';
        });
    }
  }
} 