import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Empservice } from '../services/empservice';
import { Emp } from '../services/emp.model';

@Component({
  selector: 'app-employee',
  standalone: false,
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {

  eid!: number;
  name!: string;
  age!: number;

  employees: Emp[] = [];

  constructor(private empservice:Empservice){

  }

  ngOnInit(){
    this.getEmployees()
  }

  onSubmit(form: NgForm){
    console.log("Attempting to add employee!")
    console.log(form.value)
    this.empservice.postEmployee(form.value).subscribe((res)=>{
      console.log(res);
    })
  }

  getEmployees(){
    this.empservice.getEmployees().subscribe(data => {
      this.employees = data;
      console.log(this.employees);
    });
  }
}
