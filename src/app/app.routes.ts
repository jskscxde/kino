import { Routes } from '@angular/router';
import { Catalog } from './pages/catalog/catalog';
import { Filmdetail } from './filmdetail/filmdetail';
import { FavoritesPage } from './pages/favorites-page/favorites-page';

export const routes: Routes = [
    { path: '', component: Catalog, title: 'Кино на любой вкус' },
    { path: 'film/:id', component: Filmdetail},
    { path: 'favorites', component: FavoritesPage },
    { path: '**', redirectTo: '' },
];
