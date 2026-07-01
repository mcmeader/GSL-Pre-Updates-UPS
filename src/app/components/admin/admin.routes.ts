import type { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'user-admin',
    loadComponent: () =>
      import('./user-admin/user-admin.component').then(
        (m) => m.UserAdminComponent,
      ),
  },
  {
    path: 'location-admin',
    loadComponent: () =>
      import('./location-admin/location-admin.component').then(
        (m) => m.LocationAdminComponent,
      ),
  },
  {
    path: 'location-group',
    loadComponent: () =>
      import('./location-group/location-group.component').then(
        (m) => m.LocationGroupComponent,
      ),
  },
  {
    path: 'admin-search',
    loadComponent: () =>
      import('./admin-search/admin-search.component').then(
        (m) => m.AdminSearchComponent,
      ),
  },
  {
    path: 'device-admin',
    loadComponent: () =>
      import('./device-admin/device-admin.component').then(
        (m) => m.DeviceAdminComponent,
      ),
  },
];
