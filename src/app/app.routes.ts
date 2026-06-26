import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'محمد العتيقي — أحوّل الأفكار إلى أنظمة رقمية',
  },
  {
    path: 'project/:slug',
    loadComponent: () =>
      import('./pages/project-detail/project-detail.component').then((m) => m.ProjectDetailComponent),
    title: 'دراسة حالة — محمد العتيقي',
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'الصفحة غير موجودة',
  },
];
