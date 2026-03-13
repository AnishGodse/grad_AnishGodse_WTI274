import { Injectable } from '@angular/core';
import { Student } from './student.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stu } from './stu.model';

@Injectable({
  providedIn: 'root',
})

export class Studentservice {

  //students: Stu[] = [];

  // student: Stu = {
  //   univRegNo: 0,
  //   rollNo: 0,
  //   name: '',
  //   standard: 0,
  //   percentage: 0,
  //   school: '',
  //   gender: ''
  // };

  constructor(private http:HttpClient){
    
  }

  postStudent(emp: Stu){
    return this.http.post('http://localhost:9090/students', emp, {responseType: 'text'})
  }

  getStudents(): Observable<Stu[]>{
    return this.http.get<Stu[]>('http://localhost:9090/students');
  }

  getStudentById(id: number): Observable<Stu>{
    return this.http.get<Stu>('http://localhost:9090/students/'+id);
  }

  updateStudent(id: number, stu: Stu){
    return this.http.put(
      'http://localhost:9090/students/'+id,
      stu,
      { responseType: 'text' }
    );
  }

  patchStudentByRegNo(regNo: number, stu: any){
    return this.http.patch(
      `http://localhost:9090/students/reg?regNo=${regNo}`,
      stu,
      { responseType: 'text' }
    );
  }

  deleteStudent(id: number){
    return this.http.delete(
      `http://localhost:9090/students/${id}`,
      { responseType: 'text' }
    );
  }

  getStudentsBySchool(name: string){
    return this.http.get<Stu[]>(
      `http://localhost:9090/students/school?name=${name}`
    );
  }

  countStudentsBySchool(name: string){
    return this.http.get<number>(
      `http://localhost:9090/students/school/count?name=${name}`
    );
  }

  countStudentsByStandard(standard: number){
    return this.http.get<number>(
      `http://localhost:9090/students/school/standard/count?standard=${standard}`
    );
  }

  getResultStudents(pass: string){
    return this.http.get<Stu[]>(
      `http://localhost:9090/students/result?pass=${pass}`
    );
  }
}
