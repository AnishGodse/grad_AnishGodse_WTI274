import { ChangeDetectorRef, Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Studentservice } from '../services/studentservice';
import { Stu } from '../services/stu.model';

@Component({
  selector: 'app-other-services',
  standalone: false,
  templateUrl: './other-services.html',
  styleUrl: './other-services.css',
})
export class OtherServices {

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
