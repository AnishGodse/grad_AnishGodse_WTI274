import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Employee } from './employee/employee';
import { Student } from './student/student';
import { Menu } from './menu/menu';
import { OtherServices } from './other-services/other-services';
import { Add } from './add/add';
import { Displayall } from './displayall/displayall';
import { Findbyid } from './findbyid/findbyid';
import { Delete } from './delete/delete';
import { Home } from './home/home';

@NgModule({
  declarations: [
    App,
    Employee,
    Student,
    Menu,
    OtherServices,
    Add,
    Displayall,
    Findbyid,
    Delete,
    Home,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
