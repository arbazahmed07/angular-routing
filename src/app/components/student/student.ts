import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Userdata } from '../../services/userdata';

@Component({
  selector: 'app-student',
  imports: [RouterLink],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {

  students: any[] = [];
  selectedCourse = '';

  constructor(private route: ActivatedRoute, private sc: Userdata) {

    const allStudents = this.sc.getStudents();

    this.route.queryParamMap.subscribe(params => {

      this.selectedCourse = params.get('course') || '';

      if (this.selectedCourse === '') {
        this.students = allStudents;
      } else {
        this.students = allStudents.filter(
          s => s.course === this.selectedCourse
        );
      }

    });

  }
}