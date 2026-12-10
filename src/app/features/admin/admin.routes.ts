import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'nova',
    loadComponent: () =>
      import('./admin-page/admin-page.component')
        .then(m => m.AdminPage),
    data: { breadcrumb: 'Nova pel·lícula' }
  },
  { path: '', redirectTo: 'nova', pathMatch: 'full' }
];