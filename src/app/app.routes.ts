import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: 'pipes', loadComponent: () => import('./Features/pipes/pipes').then((c) => c.Pipes) },
   {path: 'directives', loadComponent: () => import('./Features/diretives/diretives').then((c) => c.Diretives)
  },
  {
    path: 'components', loadComponent: () => import('./Features/components/components').then((c) => c.Components)
  }
];
