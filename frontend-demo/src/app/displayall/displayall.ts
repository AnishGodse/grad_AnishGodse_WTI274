import { ChangeDetectorRef, Component } from '@angular/core';
import { Studentservice } from '../services/studentservice';
import { Stu } from '../services/stu.model';

@Component({
  selector: 'app-displayall',
  standalone: false,
  templateUrl: './displayall.html',
  styleUrl: './displayall.css',
})
export class Displayall {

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

// GET ALL STUDENTS
getAllStudents(){
this.studentservice.getStudents().subscribe(data=>{
this.students = data;
console.log(this.students);
this.cd.detectChanges();
});
}
}
