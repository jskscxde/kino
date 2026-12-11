import { Component, inject, signal } from '@angular/core';
import { FilmService } from '../services/film.services';
import { ActivatedRoute } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { FilmDetail } from '../models/film';
import { Subscription } from 'rxjs';


@Component({
  imports: [],
  selector: 'app-filmdetail',
  styleUrl: './filmdetail.css',
  templateUrl: './filmdetail.html',
})
export class Filmdetail {
  api = inject(FilmService);
  route = inject(ActivatedRoute);
  pageTitle = inject(Title);
  film = signal<FilmDetail | null>(null);
  loading = signal(true);
  id = 0;
  request = new Subscription();
  routeSubscription = new Subscription();
  
  ngOnInit(){
    // film/301 -> params.get('id') return 301
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.id = Number(params.get('id'));
      this.load()
    });
  }
  load(): void{
    this.request.unsubscribe();
    this.film.set(null);

    this.loading.set(true);

    this.request = this.api.getFilm(this.id).subscribe({
      next: (film) => {
        console.log(film);
        this.film.set(film);
        this.loading.set(false);
      },
    });
  }

  ngOnDestroy(){
    this.request.unsubscribe();
    this.routeSubscription.unsubscribe();
  }

}
