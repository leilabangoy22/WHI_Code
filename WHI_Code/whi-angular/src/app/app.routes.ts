import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Wang Home Renovations Inc. | Built With Care' },
  { path: '**', redirectTo: '' },
];
