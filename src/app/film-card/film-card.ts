import { Component, input, output } from '@angular/core';
import { Film } from '../models/film';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-film-card',
  styleUrl: './film-card.css',
  templateUrl: './film-card.html',
})
export class FilmCard {
  film = input.required<Film>();
  saved = input(false);
  toggleFavorite = output<Film>();

  getCountriesString(countries: { country: string }[]): string {
    if (!countries || countries.length === 0) return '';
    return countries.map(c => c.country).join(', ');
  }
}
