import { Component } from '@angular/core';
import { Create } from '../create/create';
import { Student } from '../services/student';
import { User } from '../services/user';

@Component({
  selector: 'app-update',
  standalone: false,
  templateUrl: './update.html',
  styleUrl: './update.css',
})
export class Update {
  student = {
    regNo: '',
    rollNo: '',
    name: '',
    standard: '',
    school: ''
  };

  constructor(public stu:Student, public user:User){
    this.student = stu.student 
  }

  public updateStudent(){
    this.stu.deleteStudent(this.student.regNo)
    this.stu.createStudent()
    this.student = {
      regNo: '',
      rollNo: '',
      name: '',
      standard: '',
      school: ''
    };
    this.stu.student = this.student;
  }
}
