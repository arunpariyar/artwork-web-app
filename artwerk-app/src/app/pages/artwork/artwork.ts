import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot } from '@angular/router';
import { ArtworkService } from '../../shared/services/artwork-service';
import { ArtworkType } from '../../models/artwork';

@Component({
  selector: 'app-artwork',
  imports: [],
  templateUrl: './artwork.html',
  styleUrl: './artwork.css',
})
export class Artwork implements OnInit {
  private activateRoute = inject(ActivatedRoute);
  artworkService = inject(ArtworkService);
  artwork = signal<ArtworkType | null>(null);
  readonly artworkId: string;

  constructor() {
    this.artworkId = this.activateRoute.snapshot.paramMap.get('id') as string;
  }

  ngOnInit(): void {
    this.artworkService.getArtworkById(this.artworkId).subscribe({
      next: (artwork) => {
        this.artwork.set(artwork);
      },
    });
  }
}
