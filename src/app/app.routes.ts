import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pellicules',
    pathMatch: 'full'
  },
  {
    path: 'pellicules',
    loadComponent: () =>
      import('./pages/cataleg-page/cataleg-page.component')
        .then(m => m.CatalegPage),
    data: { breadcrumb: 'Pel·lícules' }
  },
  {
    path: 'pellicules/:id',
    loadComponent: () =>
      import('./pages/detall-page/detall-page.component')
        .then(m => m.DetallPage),
    data: { breadcrumb: 'Detall' }
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login-page/login-page.component')
        .then(m => m.LoginPage),
    data: { breadcrumb: 'Inici de sessió' }
  },
  {
    path: 'estadistiques',
    loadComponent: () =>
      import('./pages/estadistiques-page/estadistiques-page.component')
        .then(m => m.EstadistiquesPage),
    data: { breadcrumb: 'Estadístiques' }
  },
    {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/admin/admin.routes')
        .then(m => m.ADMIN_ROUTES),
    data: { breadcrumb: 'Administració' }
  },
  {
    path: '**',
    redirectTo: 'pellicules'
  }
];