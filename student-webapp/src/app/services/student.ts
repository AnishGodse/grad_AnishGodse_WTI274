import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Student {
  students: any[] = [];
  student = {
    regNo: '',
    rollNo: '',
    name: '',
    standard: '',
    school: ''
  };

  createStudent() {
    this.students.push({ ...this.student});
    console.log("Student Added:", this.student);
    console.log("Students:", this.students);

    this.student = {
      regNo: '',
      rollNo: '',
      name: '',
      standard: '',
      school: ''
    };
  }

  deleteStudent(regNo: any) {
    this.students = this.students.filter(student => student.regNo != regNo);
    console.log("Students:", this.students);
  }
}
