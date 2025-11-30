import { Routes } from '@angular/router';
import { Hero } from './hero/hero';
import { Component } from '@angular/core';
import { RedirectPage } from './redirect-page/redirect-page';
import { Main } from './main/main';

export const routes: Routes = [
    {
        path:'',
        component:RedirectPage
    },
     {
        path:'Main',
        component:Main
    }
];
