import { Component } from '@angular/core';
import { Student } from '../services/student';
import { User } from '../services/user';

@Component({
  selector: 'app-create',
  standalone: false,
  templateUrl: './create.html',
  styleUrls: ['./create.css']
})
export class Create {
  student = {
    regNo: '',
    rollNo: '',
    name: '',
    standard: '',
    school: ''
  };

  constructor(public stu:Student, public user:User){
    stu.student = this.student
  }

  public createStudent(){
    this.stu.createStudent();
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