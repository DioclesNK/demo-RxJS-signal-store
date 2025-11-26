import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'subscribe',
    loadComponent: () =>
      import('./ui/page/subscribe-page/subscribe-page').then(m => m.SubscribePage),
  },
  {
    path: '',
    redirectTo: 'subscribe',
    pathMatch: 'full',
  },
  {
    path: 'signal',
    loadComponent: () =>
      import('./ui/page/signal-page/signal-page').then(m => m.SignalPage),
  },
  {
    path: 'store',
    loadComponent: () =>
      import('./ui/page/store-page/store-page').then(m => m.StorePage),
  },
];
