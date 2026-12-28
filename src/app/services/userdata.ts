import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  course: string;
  marks: number;
  attendance: number;
  active: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Userdata {
  students: Student[] = [
    { id: 1, name: 'Rahul', course: 'Angular', marks: 85, attendance: 90, active: true },
    { id: 2, name: 'Priya', course: 'React', marks: 35, attendance: 60, active: true },
    { id: 3, name: 'Amit', course: 'Python', marks: 65, attendance: 75, active: false },
    { id: 4, name: 'Sneha', course: 'Node.js', marks: 90, attendance: 95, active: true },
    { id: 5, name: 'Karan', course: 'Angular', marks: 95, attendance: 85, active: true },
  ];

  getStudents(): Student[] {
    return this.students;
  }

  getAngularStudents(course: string): Student[] {
    return this.students.filter((student) => student.course === course);
  }

  getCourses(): string[] {
    const courses = this.students.map(student => student.course);
    return ['All', ...new Set(courses)];
  }

  getStudentByCourse(course: string): Student[] {
    if (course === 'All') {
      return this.students;
    }
    return this.students.filter((student) => student.course === course);
  }
}