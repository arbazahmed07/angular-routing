import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Contact } from './components/contact/contact';
import { About } from './components/about/about';
import { StudentDetails } from './components/student-details/student-details';
import { Student } from './components/student/student';

export const routes: Routes = [
    {
        path: 'home',
        component: Home
    },
    {
        path: 'about',
        component: About

    },
    {
        path: 'contact',
        component: Contact
    },
    {
        path: 'student/:id',
        component: StudentDetails
    },
    {
        path: 'student',
        component: Student
    }

];
