import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Notfound } from './notfound/notfound';
import { About } from './about/about';
import { Portfolio } from './portfolio/portfolio';
import { Contact } from './contact/contact';

export const routes: Routes = [
    // {path:"",redirectTo:"#",pathMatch:"full"},
    // {path:"#",component:Home,children:
    //     [
    //         {path:"about",component:About},
    //         {path:"portfolio",component:Portfolio},
    //         {path:"contact",component:Contact}
    //     ]
    // },
    // {path:"**",component:Notfound}
    
{path:'',component:Home},
{path:"about",component:About},
{path:"contact",component:Contact},
{path:"portfolio",component:Portfolio},
{path:"**",component:Notfound}

];
