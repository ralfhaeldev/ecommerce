import { Routes } from '@angular/router';
import { Home } from './home';
import { Car } from './car/car';
import { Product } from './product/product';
import { Profile } from './profile/profile';
export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: Home,
    children: [
      { path: '', component: Product },
      { path: 'products', component: Product },
      { path: 'cart', component: Car },
      { path: 'profile', component: Profile },
    ],
  },
];
