import { Component } from '@angular/core';
import { Student } from '../services/student';

@Component({
  selector: 'app-details',
  standalone: false,
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {

  constructor(public stu:Student){
    
  }

}