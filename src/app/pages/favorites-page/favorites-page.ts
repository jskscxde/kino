import { Component, inject } from '@angular/core';
import { FilmCard } from '../../film-card/film-card';
import { Favorites } from '../../services/favorites';

@Component({
  selector: 'app-favorites-page',
  imports: [FilmCard],
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.css',
})
export class FavoritesPage {
  favorites = inject(Favorites);
}