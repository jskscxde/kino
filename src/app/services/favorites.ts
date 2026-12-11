import { Injectable, signal } from '@angular/core';
import { Film } from '../models/film';

@Injectable({
    providedIn: 'root',
})
export class Favorites {
    films = signal<Film[]>(this.read());
    has(id: number){
        for (const film of this.films()){
            if (film.kinopoiskId === id){
                return true;
            }
        }
        return false;
    }

    toggle(film: Film): void {
  const exists = this.has(film.kinopoiskId);

  if (exists) {
    // удалить
    const updated = this.films().filter(
      (f) => f.kinopoiskId !== film.kinopoiskId
    );
    this.films.set(updated);
  } else {
    // добавить
    this.films.set([...this.films(), film]);
  }

  this.save();
}

    save(): void{
        const text = JSON.stringify(this.films());
        localStorage.setItem('favorites-bd', text);
    }

    read(): Film[]{
        try {
            const text = localStorage.getItem('favorites-bd');
            if (text === null) {
                return [];
            }
            const films: Film[] = [];
            const saved = JSON.parse(text);
            for (const film of saved){
                
                films.push(film);
            }
            return films;
        } catch{
            return []
        }
    }
}
