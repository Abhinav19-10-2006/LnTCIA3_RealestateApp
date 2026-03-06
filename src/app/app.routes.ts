import { Routes } from '@angular/router';
import { PropertyListComponent } from './components/property-list/property-list.component';
import { PropertyDetailComponent } from './components/property-detail/property-detail.component';
import { AddPropertyComponent } from './components/add-property/add-property.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'properties', component: PropertyListComponent },
  {
    path: 'property/:id',
    component: PropertyDetailComponent
  },
  {
    path: 'add-property',
    component: AddPropertyComponent,
    canActivate: [authGuard]
  },
  {
    path: 'edit-property/:id',
    component: AddPropertyComponent,
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    component: UserDashboardComponent,
    canActivate: [authGuard]
  },
  { path: 'login', component: LoginComponent },
  { path: 'not-found', component: NotFoundComponent },
  { path: '**', redirectTo: 'not-found' }
];
