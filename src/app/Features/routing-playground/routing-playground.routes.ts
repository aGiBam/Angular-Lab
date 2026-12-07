import { Routes } from '@angular/router';
import { adminChildGuard } from './guards-resolvers/guards/admin-child.guard';
import { authGuard } from './guards-resolvers/guards/auth.guard';
import { experimentalUiMatchGuard } from './guards-resolvers/guards/feature-flag.guard';
import { unsavedChangesGuard } from './guards-resolvers/guards/unsaved-changes.guard';
import { userResolver } from './guards-resolvers/resolvers/user.resolver';
import { AuthService } from './guards-resolvers/services/auth.service';
import { UserService } from './guards-resolvers/services/user.service';

export const ROUTING_PLAYGROUND_ROUTES: Routes = [
  {
    path: '',
    providers: [AuthService, UserService],
    loadComponent: () =>
      import('./routing-playground').then((m) => m.RoutingPlaygroundComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./overview/routing-overview').then((m) => m.RoutingOverviewComponent),
      },
      {
        path: 'config',
        loadComponent: () =>
          import('./router-config/router-config-playground').then(
            (m) => m.RouterConfigPlaygroundComponent,
          ),
        children: [
          {
            path: 'binding/:itemId',
            data: {
              staticNote: 'Static value from route.data',
              sharedKey: 'from-static-data',
            },
            resolve: {
              resolvedStamp: () => `Resolved at ${new Date().toLocaleTimeString()}`,
              sharedKey: () => 'from-resolver-wins',
            },
            loadComponent: () =>
              import('./router-config/input-binding-demo').then(
                (m) => m.InputBindingDemoComponent,
              ),
          },
        ],
      },
      {
        path: 'guards-resolvers',
        loadComponent: () =>
          import('./guards-resolvers/guards-resolvers-shell').then(
            (m) => m.GuardsResolversShell,
          ),
        children: [
          { path: '', redirectTo: 'users', pathMatch: 'full' },
          {
            path: 'users',
            loadComponent: () =>
              import('./guards-resolvers/pages/users-list/users-list').then(
                (m) => m.UsersListComponent,
              ),
          },
          {
            path: 'users/:id',
            canActivate: [authGuard],
            resolve: { user: userResolver },
            loadComponent: () =>
              import('./guards-resolvers/pages/user-details/user-details').then(
                (m) => m.UserDetailsComponent,
              ),
          },
          {
            path: 'users/:id/edit',
            canActivate: [authGuard],
            canDeactivate: [unsavedChangesGuard],
            resolve: { user: userResolver },
            loadComponent: () =>
              import('./guards-resolvers/pages/edit-user/edit-user').then(
                (m) => m.EditUserComponent,
              ),
          },
          {
            path: 'admin',
            canActivateChild: [adminChildGuard],
            loadComponent: () =>
              import('./guards-resolvers/pages/admin/admin-layout').then(
                (m) => m.AdminLayoutComponent,
              ),
            children: [
              { path: '', redirectTo: 'audit', pathMatch: 'full' },
              {
                path: 'audit',
                loadComponent: () =>
                  import('./guards-resolvers/pages/admin/admin-audit').then(
                    (m) => m.AdminAuditComponent,
                  ),
              },
              {
                path: 'permissions',
                loadComponent: () =>
                  import('./guards-resolvers/pages/admin/admin-permissions').then(
                    (m) => m.AdminPermissionsComponent,
                  ),
              },
            ],
          },
          {
            path: 'experiments',
            canMatch: [experimentalUiMatchGuard],
            loadComponent: () =>
              import('./guards-resolvers/pages/experiments/experiments-v2').then(
                (m) => m.ExperimentsV2Component,
              ),
          },
          {
            path: 'experiments',
            loadComponent: () =>
              import('./guards-resolvers/pages/experiments/experiments-legacy').then(
                (m) => m.ExperimentsLegacyComponent,
              ),
          },
          {
            path: 'login',
            loadComponent: () =>
              import('./guards-resolvers/pages/login/login').then((m) => m.LoginComponent),
          },
        ],
      },
      {
        path: 'navigation',
        loadComponent: () =>
          import('./navigation/navigation-playground').then(
            (m) => m.NavigationPlaygroundComponent,
          ),
        children: [
          {
            path: 'section/:sectionId',
            loadComponent: () =>
              import('./navigation/navigation-target').then((m) => m.NavigationTargetComponent),
          },
        ],
      },
      {
        path: 'outlets',
        loadComponent: () =>
          import('./outlets/outlets-playground').then((m) => m.OutletsPlaygroundComponent),
        children: [
          { path: '', redirectTo: 'feed', pathMatch: 'full' },
          {
            path: 'feed',
            data: { label: 'Feed View (Primary Nested Route)' },
            loadComponent: () =>
              import('./outlets/outlet-child').then((m) => m.OutletChildComponent),
          },
          {
            path: 'settings',
            data: { label: 'Settings View (Primary Nested Route)' },
            loadComponent: () =>
              import('./outlets/outlet-child').then((m) => m.OutletChildComponent),
          },
          {
            path: 'panel',
            outlet: 'inspector',
            loadComponent: () =>
              import('./outlets/inspector-panel').then((m) => m.InspectorPanelComponent),
          },
        ],
      },
    ],
  },
];
