import { Routes } from '@angular/router';
import { Login } from './login/login';
import { CreateProfile } from './create-profile/create-profile';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    component: Login,
    title: 'Iniciar Sesión',
  },
  {
    path: 'create',
    component: CreateProfile,
    title: 'Crear cuenta',
  },
];
