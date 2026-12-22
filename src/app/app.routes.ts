import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Auth } from './pages/auth/auth';
import { Dashboard } from './pages/dashboard/dashboard';
import { Overview as DashOverview} from './pages/dashboard/overview/overview';
import { Overview as AdminOverview} from './pages/admin/overview/overview';
import { Plans } from './pages/dashboard/plans/plans';
import { Wallet } from './pages/dashboard/wallet/wallet';
import { Profile } from './pages/dashboard/profile/profile';
import { NotFound } from './pages/not-found/not-found';
import { Settings } from './pages/dashboard/settings/settings';
import { Test } from './pages/test/test';
import { Admin } from './pages/admin/admin';
import { Redirect } from './pages/redirect/redirect';
import { Pricing } from './pages/admin/pricing/pricing';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'auth', component: Auth },
    {
        path: 'dash',
        component: Dashboard,
        children: [
            { path: 'overview', component: DashOverview },
            { path: 'plans', component: Plans },
            { path: 'wallet', component: Wallet },
            { path: 'profile', component: Profile },
            { path: 'settings', component: Settings },
            { path: '**', redirectTo: 'overview' }
        ],
    },
    { path: 'dashboard', redirectTo: 'dash' },
    {
        path: 'admin',
        component: Admin,
        children: [
            { path: '', component: AdminOverview },
            { path: 'pricing', component: Pricing },
        ],
    },
    { path: '_red', component: Redirect },
    { path: 'test', component: Test },
    { path: '**', component: NotFound }
];
