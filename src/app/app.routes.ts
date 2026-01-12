import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterUserComponent } from './features/User/register-user/register-user.component';
import { TaskComponent } from './features/task/task/task.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent},
  { path: 'home', component: TaskComponent},
  { path: 'register', component: RegisterUserComponent},
  { path: '', redirectTo: 'login', pathMatch: 'full'}
];
