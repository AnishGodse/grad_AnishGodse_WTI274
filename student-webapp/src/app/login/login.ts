import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../services/user';
import { Role } from '../services/role';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  
  constructor(private router: Router, private user: User, private role: Role){

  }
  abc(event: any){
    event.preventDefault()
    let uname: string = event.target.elements[0].value
    let pwd: string = event.target.elements[1].value
    let role: string = event.target.elements[2].value
    console.log("Username : " + event.target.elements[0].value)
    console.log("Password : " + event.target.elements[1].value)
    console.log("Role : " + event.target.elements[2].value)
    console.log(event.target.elements[2].value)
    console.log("============================")

    if(uname == pwd){
      this.user.setString(uname)
      this.role.setString(role)
      //console.log("check" + this.role.getString())
      this.router.navigate(['success'])
    }else{
      this.router.navigate(['failure'])
    }
  }
}
