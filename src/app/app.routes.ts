import { Component } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';
import { ProductComponent } from './product/product.component';

export const routes: Routes = [
     {
    path: 'home',
    loadChildren: () =>
      loadRemoteModule({
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        remoteName: 'mfe',
        exposedModule: './HomeModule'
      }).then(m => m.HomeModule),
    },
    {
        path:'product',
        component:ProductComponent,
        pathMatch:'full'
    },
   
];
