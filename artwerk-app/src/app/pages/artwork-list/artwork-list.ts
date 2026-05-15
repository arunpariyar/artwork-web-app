import { Component, inject, OnInit, signal } from '@angular/core';
import { ArtworkType } from '../../models/artwork';
import { ArtworkService } from '../../shared/services/artwork-service';
import { Router, RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, finalize } from 'rxjs';
@Component({
  selector: 'app-artwork-list',
  imports: [ReactiveFormsModule, RouterLink],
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
    this.artworkService
      .getArtworks()
      .pipe(
        finalize(() => {
          this.loading.set(false);
        }),
      )
      .subscribe({
        next: (artworks) => {
          this.artworks.set(artworks);
          this.results.set(artworks);
        },
        error: (error) => {
          this.error.set(true);
          console.log(error);
          this.errorMessage.set(error);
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

  // handleBtn(id: string) {
  //   this.router.navigate([`/details/${id}`]);
  // }
}
