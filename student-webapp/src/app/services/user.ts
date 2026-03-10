import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class User {
  private name:string = "Guest"

  constructor(){

  }

  public setString(name:string){
    this.name = name
  }

  public getString(): string{
    return this.name
  }
}
