import { Routes } from '@angular/router';
import { Bienvenida } from './components/bienvenida/bienvenida';
import { Login } from './components/login/login';
import { Registro } from './components/registro/registro';
import { SobreMi } from './components/sobre-mi/sobre-mi';
import { Error } from './components/error/error';   

export const routes: Routes = 
[
    {path: '', component: Bienvenida},
    {path:'home',component:Bienvenida},
    {path:'login',component:Login},
    {path:'register',component:Registro},
    {path:'about_me',component:SobreMi},
    {path:'**',component:Error}
];
