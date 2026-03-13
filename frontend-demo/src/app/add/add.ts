import { ChangeDetectorRef, Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Studentservice } from '../services/studentservice';
import { Stu } from '../services/stu.model';

@Component({
  selector: 'app-add',
  standalone: false,
  templateUrl: './add.html',
  styleUrl: './add.css',
})
export class Add {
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

ngOnInit(){}

// ADD STUDENT
onSubmit(form: NgForm){
console.log("Attempting to add Student!");
console.log(form.value);


const data = {
  univRegNo: form.value.addUnivRegNo,
  rollNo: form.value.addRollNo,
  name: form.value.addName,
  standard: form.value.addStandard,
  percentage: form.value.addPercentage,
  school: form.value.addSchool,
  gender: form.value.addGender
};

this.studentservice.postStudent(data).subscribe(res=>{
  console.log(res);
  this.cd.detectChanges();
});
form.reset();


}
}
