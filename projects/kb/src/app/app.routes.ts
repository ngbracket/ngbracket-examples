import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';

import { KbStore } from './data/kb-store';

const editTitle: ResolveFn<string> = (route) => {
  const article = inject(KbStore).byId(route.paramMap.get('id') ?? '');
  return article ? `Edit: ${article.title}` : 'Edit article';
};

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shell/kb-shell').then((m) => m.KbShell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'browse' },
      { path: 'browse', title: 'Browse', loadComponent: () => import('./pages/browse').then((m) => m.Browse) },
      {
        path: 'articles/new',
        title: 'New article',
        loadComponent: () => import('./pages/article-form').then((m) => m.ArticleForm),
      },
      {
        path: 'articles/:id/edit',
        title: editTitle,
        loadComponent: () => import('./pages/article-form').then((m) => m.ArticleForm),
      },
      { path: 'manage', title: 'Manage articles', loadComponent: () => import('./pages/manage').then((m) => m.Manage) },
      { path: 'settings', title: 'Settings', loadComponent: () => import('./pages/settings').then((m) => m.Settings) },
    ],
  },
  { path: '**', redirectTo: '' },
];
