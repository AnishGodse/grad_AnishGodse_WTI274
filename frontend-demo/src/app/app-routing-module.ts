import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OtherServices } from './other-services/other-services';
import { Add } from './add/add';
import { Displayall } from './displayall/displayall';
import { Findbyid } from './findbyid/findbyid';
import { Delete } from './delete/delete';
import { Student } from './student/student';
import { Home } from './home/home';

const routes: Routes = [
  {
    path: 'other',
    component: OtherServices
  },
  {
    path: 'add',
    component: Add
  },
  {
    path: 'displayall',
    component: Displayall
  },
  {
    path: 'findbyid',
    component: Findbyid
  },
  {
    path: 'delete',
    component: Delete
  },
  {
    path: 'update',
    component: Student
  },
  {
    path: 'home',
    component: Home
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
