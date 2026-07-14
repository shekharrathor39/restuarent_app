import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'customer/food/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: 'customer/order-tracking/:id',
    renderMode: RenderMode.Client,
  },
];
