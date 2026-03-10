import { CanActivateFn, Router } from '@angular/router';
import { User } from '../services/user';
import { Role } from '../services/role';
import { inject } from '@angular/core';

export const opguardGuard: CanActivateFn = (route, state) => {
  let user: User = inject(User)
  let role: Role = inject(Role)
  let router: Router = inject(Router)
  if(user.getString() == "Guest"){
    return false
  }else if(route.data[0]==role.getString() || route.data[1]==role.getString()){
    return true
  }else{
    //console.log("hi"+route.data[0] +" "+ route.data[1] +" " + role.getString())
    router.navigate(['failure'])
    return false;
  }
};
