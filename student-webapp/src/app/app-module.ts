import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Menu } from './menu/menu';
import { Login } from './login/login';
import { Create } from './create/create';
import { Update } from './update/update';
import { Delete } from './delete/delete';
import { Failure } from './failure/failure';
import { User } from './services/user';
import { Role } from './services/role';
import { Home } from './home/home';
import { Success } from './success/success';
import { FormsModule } from '@angular/forms';
import { Details } from './details/details';
import { Profile } from './profile/profile';

@NgModule({
  declarations: [
    App,
    Menu,
    Login,
    Create,
    Update,
    Delete,
    Failure,
    Home,
    Success,
    Details,
    Profile,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), User, Role],
  bootstrap: [App],
})
export class AppModule {}
