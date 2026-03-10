import { Component } from '@angular/core';
import { Student } from '../services/student';
import { User } from '../services/user';

@Component({
  selector: 'app-delete',
  standalone: false,
  templateUrl: './delete.html',
  styleUrl: './delete.css',
})
export class Delete {
  regNo: any
  constructor(public stu:Student, public user:User){
    this.regNo = stu.student.regNo
    this.stu = stu 
  }

  public deleteStudent(){
    this.stu.deleteStudent(this.regNo)
    this.regNo = null
  }

}
