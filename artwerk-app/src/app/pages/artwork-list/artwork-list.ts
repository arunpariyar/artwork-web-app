import { Component, inject, OnInit, signal } from '@angular/core';
import { ArtworkType } from '../../models/artwork';
import { ArtworkService } from '../../shared/services/artwork-service';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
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

  query = new FormControl('', [Validators.required]);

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

    this.query.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe((input) => {
      if (input) {
        const filteredSearch = this.artworks().filter((artwork) =>
          artwork.title.toLowerCase().includes(input.toLowerCase()),
        );

        this.results.set(filteredSearch);
      }
    });
  }

  handleBtn(id: string) {
    this.router.navigate([`/details/${id}`]);
  }
}
