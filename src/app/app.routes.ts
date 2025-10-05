import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'apresentacao',
    pathMatch: 'full'
  },
  {
    path: 'apresentacao',
    loadComponent: () => import('./pages/apresentacao/apresentacao.page').then(m => m.ApresentacaoPage)
  },
  {
    path: 'card',
    loadComponent: () => import('./pages/card/card.page').then(m => m.CardPage)
  },
  {
    path: 'api',
    loadComponent: () => import('./pages/api/api.page').then(m => m.ApiPage)
  }
];
