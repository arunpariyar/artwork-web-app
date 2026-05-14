import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ArtworkType } from '../../models/artwork';
@Injectable({
  providedIn: 'root',
})
export class ArtworkService {
  private httpService = inject(HttpClient);
  baseUrl = 'http://localhost:3000';

  getArtworks() {
    return this.httpService.get<ArtworkType[]>(this.baseUrl + '/getAllArtworks');
  }

  getArtworkById(id: string) {
    return this.httpService.get<ArtworkType>(this.baseUrl + `/getAllArtworks/${id}`);
  }
}
