import type { Routes } from '@angular/router';

export const OPERATIONS_ROUTES: Routes = [
  {
    path: 'arrive',
    loadComponent: () =>
      import('./arrive/arrive.component').then((m) => m.ArriveComponent),
  },
  {
    path: 'depart',
    loadComponent: () =>
      import('./depart/depart.component').then((m) => m.DepartComponent),
  },
];
