import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { HomeComponent } from './features/home/home.component';
import { RegisterUserComponent } from './features/User/register-user/register-user.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent},
  { path: 'home', component: HomeComponent},
  { path: 'register', component: RegisterUserComponent},
  { path: '', redirectTo: 'login', pathMatch: 'full'}
];
