import { Component } from '@angular/core';
import { User } from '../services/user';
import { Role } from '../services/role';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

  constructor(public user:User, public role:Role){

  }
}
