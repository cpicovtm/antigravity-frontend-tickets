import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { roleGuard } from './core/role.guard';
import { AppShellComponent } from './pages/app-shell.component';
import { LoginComponent } from './pages/login.component';
import { RegisterComponent } from './pages/register.component';
import { TicketsListComponent } from './pages/tickets-list.component';
import { TicketCreateComponent } from './pages/ticket-create.component';
import { TicketDetailComponent } from './pages/ticket-detail.component';
import { AdminShellComponent } from './pages/admin-shell.component';
import { AdminProfilesComponent } from './pages/admin-profiles.component';
import { AdminModulesComponent } from './pages/admin-modules.component';
import { AdminOptionsComponent } from './pages/admin-options.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    component: AppShellComponent,
    canActivate: [authGuard],
    children: [
      { path: 'tickets', component: TicketsListComponent },
      { path: 'tickets/nuevo', component: TicketCreateComponent, canActivate: [roleGuard(['CLIENTE'])] },
      { path: 'tickets/:id', component: TicketDetailComponent },
      {
        path: 'admin',
        component: AdminShellComponent,
        canActivate: [roleGuard(['ADMIN'])],
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'perfiles' },
          { path: 'perfiles', component: AdminProfilesComponent },
          { path: 'modulos', component: AdminModulesComponent },
          { path: 'opciones', component: AdminOptionsComponent },
        ],
      },
      { path: '', pathMatch: 'full', redirectTo: 'tickets' },
    ],
  },
  { path: '**', redirectTo: '' },
];
