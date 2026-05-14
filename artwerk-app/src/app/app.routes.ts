import { Routes } from '@angular/router';
import { ArtworkList } from './pages/artwork-list/artwork-list';
import { Artwork } from './pages/artwork/artwork';

export const routes: Routes = [
  {
    path: 'details',
    component: ArtworkList,
  },
  {
    path: 'details/:id',
    component: Artwork,
  },
];
