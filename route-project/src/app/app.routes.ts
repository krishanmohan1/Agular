import { Routes } from '@angular/router';
import { HomeComponent } from '../component/home-component/home-component';
import { ProductComponent } from '../component/product-component/product-component';
import { ElectronicComponent } from '../component/electronic-component/electronic-component';
import { AboutComponent } from '../component/about-component/about-component';
import { PageNotFound } from '../component/page-not-found/page-not-found';
import { PageInfo } from '../component/home-child/page-info/page-info';

import { Feedback } from '../component/home-child/feedback/feedback';
import { Profile } from '../component/home-child/profle/profle';

export const routes: Routes = [
    {path:"", component:HomeComponent,
        children:[
            { path: "", redirectTo: "pageinfo", pathMatch: "full" },
            {path:"pageinfo", component:PageInfo},
            {path:"profile", component:Profile},
            {path:"feedback", component:Feedback},
        ]
    }, 
    {path:"product", component:ProductComponent},
    {path:"electronic", component:ElectronicComponent},
    {path:"about", component:AboutComponent},
    {path:"**", component:PageNotFound},
];

