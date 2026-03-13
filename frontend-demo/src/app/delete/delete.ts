import { ChangeDetectorRef, Component } from '@angular/core';
import { Studentservice } from '../services/studentservice';
import { Stu } from '../services/stu.model';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-delete',
  standalone: false,
  templateUrl: './delete.html',
  styleUrl: './delete.css',
})
export class Delete {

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

// DELETE STUDENT
deleteStudent(form: NgForm){


const id = form.value.deleteId;

console.log("Attempting to delete:", id);

this.studentservice.deleteStudent(id)
  .subscribe(res=>{
    console.log(res);
  });

form.reset();
}

}
