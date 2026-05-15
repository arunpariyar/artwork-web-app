import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ArtworkType } from '../../models/artwork';
import { catchError, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ArtworkService {
  private httpService = inject(HttpClient);

  baseUrl = 'http://localhost:3000';

  getArtworks() {
    return this.httpService
      .get<ArtworkType[]>(this.baseUrl + '/getAllArtworks')
      .pipe(catchError((error: HttpErrorResponse) => throwError(() => this.handleError(error))));
  }

  getArtworkById(id: string) {
    return this.httpService
      .get<ArtworkType>(this.baseUrl + `/getAllArtworks/${id}`)
      .pipe(catchError((error: HttpErrorResponse) => throwError(() => this.handleError(error))));
  }

  handleError(error: HttpErrorResponse) {
    if (error.status === 0) {
      return new Error('Server was not found, check internet connection');
    }

    if (error.status === 404) {
      return new Error(`Resource not found : ${error.url} `);
    }

    if (error.status === 400) {
      return new Error('Bad Request');
    }

    return new Error(`${error.status} - ${error.message}`);
  }
}
