import { Injectable } from '@angular/core';
import { Emp } from './emp.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Empservice {

  employee!: Emp
  employees!: Emp[]

  constructor(private http:HttpClient){
    
  }

  postEmployee(emp: Emp){
    return this.http.post('http://localhost:8181/employees', emp)
  }

  getEmployees(): Observable<Emp[]>{
    return this.http.get<Emp[]>('http://localhost:8181/employees');
  }
}
