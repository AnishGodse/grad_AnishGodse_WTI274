import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { Create } from './create/create';
import { Update } from './update/update';
import { Delete } from './delete/delete';
import { Failure } from './failure/failure';
import { Home } from './home/home';
import { Success } from './success/success';
import { opguardGuard } from './guard/opguard-guard';
import { Details } from './details/details';
import { Profile } from './profile/profile';

const routes: Routes = [
  {
    path: 'home',
    component: Home
  },
  {
    path: 'success',
    component: Success
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'create',
    component: Create,
    canActivate: [opguardGuard],
    data: ["ADMIN"]
  },
  {
    path: 'update',
    component: Update,
    canActivate: [opguardGuard],
    data: ["ADMIN"]
  },
  {
    path: 'details',
    component: Details
  },
  {
    path: 'delete',
    component: Delete,
    canActivate: [opguardGuard],
    data: ["ADMIN"]
  },
  {
    path: 'failure',
    component: Failure
  },
  {
    path: 'profile',
    component: Profile
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
