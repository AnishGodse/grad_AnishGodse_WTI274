import { Component } from '@angular/core';
import { Studentservice } from '../services/studentservice';
import { NgForm } from '@angular/forms';
import { Stu } from '../services/stu.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
selector: 'app-student',
standalone: false,
templateUrl: './student.html',
styleUrl: './student.css',
})
export class Student {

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


}

// GET ALL STUDENTS
getAllStudents(){
this.studentservice.getStudents().subscribe(data=>{
this.students = data;
console.log(this.students);
this.cd.detectChanges();
});
}

// GET STUDENT BY ID
getById(form: NgForm){
const id = form.value.findid;


this.studentservice.getStudentById(id).subscribe(data=>{
  this.student = data;
  console.log(this.student);
  this.cd.detectChanges();
});


}

// UPDATE STUDENT
updateStudent(form: NgForm){
console.log("Attempting to update Student!");
console.log(this.student);


this.studentservice
  .updateStudent(this.student.univRegNo, this.student)
  .subscribe(res=>{
    console.log(res);
  });


}

patchStudent(form: NgForm){

  let data:any = {...form.value};

  data.univRegNo = data.patchRegNo;
  delete data.patchRegNo;

  if(data.patchRollNo === '' || data.patchRollNo == null) data.rollNo = 0;
  else data.rollNo = data.patchRollNo;

  if(data.patchStandard === '' || data.patchStandard == null) data.standard = 0;
  else data.standard = data.patchStandard;

  if(data.patchPercentage === '' || data.patchPercentage == null) data.percentage = 0;
  else data.percentage = data.patchPercentage;

  data.name = data.patchName === '' ? null : data.patchName;
  data.school = data.patchSchool === '' ? null : data.patchSchool;
  data.gender = data.patchGender === '' ? null : data.patchGender;

  delete data.patchRollNo;
  delete data.patchStandard;
  delete data.patchPercentage;
  delete data.patchName;
  delete data.patchSchool;
  delete data.patchGender;

  console.log("Final data:", data);

  this.studentservice
      .patchStudentByRegNo(data.univRegNo, data)
      .subscribe(res=>{
        console.log(res);
      });

}

// DELETE STUDENT
deleteStudent(form: NgForm){


const id = form.value.deleteId;

console.log("Attempting to delete:", id);

this.studentservice.deleteStudent(id)
  .subscribe(res=>{
    console.log(res);
  });


}

// GET STUDENTS BY SCHOOL
getStudentsBySchool(form: NgForm){


const school = form.value.searchSchool;

this.studentservice.getStudentsBySchool(school)
  .subscribe(data=>{
    this.students = data;
    console.log(this.students);
    this.cd.detectChanges();
  });


}

// COUNT STUDENTS BY SCHOOL
countStudentsBySchool(form: NgForm){


const school = form.value.countSchool;

this.studentservice.countStudentsBySchool(school)
  .subscribe(data=>{
    this.schoolCount = data;
    console.log(this.schoolCount);
    this.cd.detectChanges();
  });


}

// COUNT STUDENTS BY STANDARD
countStudentsByStandard(form: NgForm){


const std = form.value.countStandard;

this.studentservice.countStudentsByStandard(std)
  .subscribe(data=>{
    this.standardCount = data;
    console.log(this.standardCount);
    this.cd.detectChanges();
  });


}

// GET RESULT STUDENTS
getResultStudents(form: NgForm){


const pass = form.value.resultPass;

this.studentservice.getResultStudents(pass)
  .subscribe(data=>{
    this.students = data;
    console.log(this.students);
    this.cd.detectChanges();
  });


}
}
