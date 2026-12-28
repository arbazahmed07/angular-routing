import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {

   isLoggedIn = false;

  login(username: string, password: string) {
    if (username === 'admin' && password === '1234') {
      this.isLoggedIn = true;
      return true;
    }

    return false;
  }

  logout() {
    this.isLoggedIn = false;
  }

  checkLogin() {
    return this.isLoggedIn;
  }

}
