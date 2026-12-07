import { Routes } from '@angular/router';
import { routingLabGuard } from './Features/routing-lab/routing-lab.guard';
import { routingLabResolver } from './Features/routing-lab/routing-lab.resolver';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./Features/roadmap/roadmap').then((c) => c.Roadmap) },
  {
    path: 'roadmap/:topicId',
    loadComponent: () =>
      import('./Features/roadmap/topic-detail/topic-detail').then((c) => c.TopicDetail),
  },
  {
    path: 'learn/:topicId',
    loadComponent: () =>
      import('./Features/roadmap/topic-detail/topic-detail').then((c) => c.TopicDetail),
  },
  { path: 'pipes', loadComponent: () => import('./Features/pipes/pipes').then((c) => c.Pipes) },
  {
    path: 'directives',
    loadComponent: () => import('./Features/diretives/diretives').then((c) => c.Diretives),
  },
  {
    path: 'components',
    loadComponent: () => import('./Features/components/components').then((c) => c.Components),
  },
  {
    path: 'routing',
    loadComponent: () => import('./Features/routing-lab/routing-lab').then((c) => c.RoutingLab),
    children: [
      {
        path: ':id',
        canActivate: [routingLabGuard],
        resolve: { itemData: routingLabResolver },
        loadComponent: () =>
          import('./Features/routing-lab/route-detail/route-detail').then((c) => c.RouteDetail),
      },
    ],
  },
  {
    path: 'routing-lab',
    loadChildren: () =>
      import('./Features/routing-playground/routing-playground.routes').then(
        (m) => m.ROUTING_PLAYGROUND_ROUTES,
      ),
  },
  {
    path: 'meeting-notes',
    loadComponent: () =>
      import('./Features/meeting-notes/meeting-notes').then((c) => c.MeetingNotes),
  },
];
