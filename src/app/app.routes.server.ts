import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'routing-lab/guards-resolvers/users/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: 'routing-lab/guards-resolvers/users/:id/edit',
    renderMode: RenderMode.Client,
  },
  {
    path: 'routing-lab/navigation/section/:sectionId',
    renderMode: RenderMode.Client,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
