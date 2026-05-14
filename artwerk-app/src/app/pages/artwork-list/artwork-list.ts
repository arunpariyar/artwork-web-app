import { Component, inject, OnInit, signal } from '@angular/core';
import { ArtworkType } from '../../models/artwork';
import { ArtworkService } from '../../shared/services/artwork-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { filter } from 'rxjs';
@Component({
  selector: 'app-artwork-list',
  imports: [ReactiveFormsModule],
  templateUrl: './artwork-list.html',
  styleUrl: './artwork-list.css',
})
export class ArtworkList implements OnInit {
  private artworkService = inject(ArtworkService);
  router = inject(Router);
  artworks = signal<ArtworkType[]>([]);
  results = signal<ArtworkType[]>([]);
  loading = signal(true);
  error = signal(false);
  errorMessage = signal('');

  searchForm = new FormGroup({
    query: new FormControl('', [Validators.required]),
  });

  ngOnInit(): void {
    this.artworkService.getArtworks().subscribe({
      next: (artworks) => {
        this.artworks.set(artworks);
        this.results.set(artworks);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.error.set(true);
        this.errorMessage.set(error.message);
      },
    });
  }

  handleBtn(id: string) {
    this.router.navigate([`/details/${id}`]);
  }

  onSubmit() {
    const { query } = this.searchForm.value;
    if (query) {
      const filteredSearch = this.artworks().filter((artwork) =>
        artwork.title.toLowerCase().includes(query.toLowerCase()),
      );

      this.results.set(filteredSearch);
    }
  }
}
