import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ValidationService } from '../../services/validation.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  username = '';
  email = '';
  password = '';
  confirmPassword = '';

  errorMessage = '';
  successMessage = '';
  constructor(private validation: ValidationService, private router: Router) {}

  register() {

    this.errorMessage = '';
    this.successMessage = '';

    if (this.validation.isEmpty(this.username)) {
      this.errorMessage = this.validation.getMessages('username');
      return;
    }

    if (this.validation.isEmpty(this.email)) {
      this.errorMessage = this.validation.getMessages('email');
      return;
    }

    if (this.validation.isEmpty(this.password)) {
      this.errorMessage = this.validation.getMessages('password');
      return;
    }

    if (this.validation.isEmpty(this.confirmPassword)) {
      this.errorMessage = this.validation.getMessages('confirmPassword');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    const user = {
      username: this.username,
      email: this.email,
      password: this.password
    };

    localStorage.setItem('user', JSON.stringify(user));

    this.successMessage = 'Registration successful!';
    this.router.navigate(['/login']);
  }
}