import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Contact } from './components/contact/contact';
import { About } from './components/about/about';
import { StudentDetails } from './components/student-details/student-details';
import { Student } from './components/student/student';
import { Login } from './components/login/login';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: Login
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'login',
        loadComponent: () => import('./components/login/login')
        .then(m => m.Login)
        // component: Login
    },
    {
        path: 'register',
        loadComponent: () => import('./components/register/register')
        .then(m => m.Register)

    },
    {
        path: 'about',
        component: About

    },
    {
        path: 'contact',
        component: Contact,
         canActivate: [authGuard]
    },
    {
        path: 'student/:id',
        component: StudentDetails
    },
    {
        path: 'student',
        component: Student,
        canActivate: [authGuard]
    }

];
