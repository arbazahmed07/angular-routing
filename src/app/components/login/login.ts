import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { FormsModule, NgModel } from '@angular/forms';
import { ValidationService } from '../../services/validation.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username = '';
  password = '';
  errorMessage = '';
  constructor(private auth: Auth, private router: Router, private validation: ValidationService) { }

  login() {

    if (this.validation.isEmpty(this.username)) {
      this.errorMessage = this.validation.getMessages('username');
      return;
    }
    if (this.validation.isEmpty(this.password)) {
      this.errorMessage = '';
      this.errorMessage = this.validation.getMessages('password');
      return;
    }

    if (this.auth.login(this.username, this.password)) {
      this.router.navigate(['/student']);
    } else {
      this.errorMessage = 'Invalid username or password';
    }
  }
}