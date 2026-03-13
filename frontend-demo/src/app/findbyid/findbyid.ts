import { ChangeDetectorRef, Component } from '@angular/core';
import { Stu } from '../services/stu.model';
import { Studentservice } from '../services/studentservice';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-findbyid',
  standalone: false,
  templateUrl: './findbyid.html',
  styleUrl: './findbyid.css',
})
export class Findbyid {

  univRegNo!: number;
rollNo!: number;
name!: string;
standard!: number;
percentage!: number;
school!: string;
gender!: string;

students: Stu[] = [];

student: Stu = {
univRegNo: 0,
rollNo: 0,
name: '',
standard: 0,
percentage: 0,
school: '',
gender: ''
};

schoolCount!: number;
standardCount!: number;

constructor(
private studentservice: Studentservice,
private cd: ChangeDetectorRef
) {}


  
// GET STUDENT BY ID
getById(form: NgForm){
const id = form.value.findid;


this.studentservice.getStudentById(id).subscribe(data=>{
  this.student = data;
  console.log(this.student);
  this.cd.detectChanges();
});


}
}
