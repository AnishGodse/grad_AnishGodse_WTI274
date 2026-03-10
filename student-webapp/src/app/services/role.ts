import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Role {
  private role:string = "Guest"
  constructor(){

  }

  public setString(role:string){
    this.role = role
  }

  public getString(): string{
    return this.role
  }
}
