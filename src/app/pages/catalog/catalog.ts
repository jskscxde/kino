import { Component, signal, inject, computed} from '@angular/core';
import { Film } from '../../models/film';
import { DEMO_FILMS } from '../../data/demo-films';
import { FilmCard } from '../../film-card/film-card';
import { Favorites } from '../../services/favorites';
import { FilmService } from '../../services/film.services';
import { Subscription } from 'rxjs';

@Component({
  imports: [FilmCard],
  selector: 'app-catalog',
  templateUrl: './catalog.html',
  styleUrl: './catalog.css'
})
export class Catalog {
  favorites = inject(Favorites);
  api = inject(FilmService);
  title = 'Кадр';
  films = signal<Film[]>([]);
  loading = signal(true);
  request = new Subscription();
  searchDraft = signal('');
  query = signal('');
  page = signal(1);
  totalPages = signal(1);
  onlyFavorites = signal(false);

  ngOnInit(): void{
    this.load();
  }

  displayedFilms = computed(() => {
      if (this.onlyFavorites()) {
        
        return this.favorites.films();
      }
     
      return this.films();
    });

  load(){
    this.request.unsubscribe();
    this.loading.set(true);
    this.films.set([]);

    let request;


    if (this.query() === ''){
      request = this.api.getCollection('TOP_250_MOVIES', this.page());
    } else{
      request = this.api.search(this.query(), this.page());
    }

    this.request = request.subscribe({
        next: (result) => {
            this.films.set(result.items);
            let limit = 50;
            this.totalPages.set(Math.max(1, Math.min(limit, result.totalPages)));
            console.log(result);
            this.loading.set(false);
        },
        error: (error) => {
            console.log(error);
            this.loading.set(false);
        },
    });
  }

  search(event: Event): void {
    event.preventDefault();
    this.query.set(this.searchDraft().trim());
    this.page.set(1);
    this.load();
  }

  changePage(page: number): void{
    this.page.set(page);
    this.load();
  }

  ngOnDestroy(): void{
    this.request.unsubscribe();
  }

  
}
