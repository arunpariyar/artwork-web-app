import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot } from '@angular/router';
import { ArtworkService } from '../../shared/services/artwork-service';
import { ArtworkType } from '../../models/artwork';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-artwork',
  imports: [],
  templateUrl: './artwork.html',
  styleUrl: './artwork.css',
})
export class Artwork implements OnInit {
  private route = inject(ActivatedRoute);
  artworkService = inject(ArtworkService);

  artwork = signal<ArtworkType | null>(null);
  loading = signal(false);
  errorMessage = signal('');
  error = signal(false);

  constructor() {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error.set(true);
      this.errorMessage.set('ArtworkID is missing');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.artworkService
      .getArtworkById(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (artwork) => {
          this.artwork.set(artwork);
        },
        error: (error) => {
          this.error.set(true);
          this.errorMessage.set(error);
        },
      });
  }
}
