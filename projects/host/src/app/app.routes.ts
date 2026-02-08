import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'remote', loadComponent: () => loadRemoteModule('remote', './component').then((m) => m.AppComponent),
    },
    {
        path: 'product', loadComponent: () => loadRemoteModule('product', './component').then((m) => m.AppComponent),
    },
    {
        path: 'about', loadComponent: () => loadRemoteModule('about', './component').then((m) => m.AppComponent),
    },
    {
        path: 'contact', loadComponent: () => loadRemoteModule('contact', './component').then((m) => m.AppComponent),
    },
    {
        path: 'cart', loadComponent: () => loadRemoteModule('cart', './component').then((m) => m.AppComponent),
    },
    {
        path: '', redirectTo: 'remote', pathMatch: 'full',
    }
];
