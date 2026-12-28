// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Auth {

//    isLoggedIn = false;

//   login(username: string, password: string) {
//     if (username === 'admin' && password === '1234') {
//       this.isLoggedIn = true;
//       return true;
//     }

//     return false;
//   }

//   logout() {
//     this.isLoggedIn = false;
//   }

//   checkLogin() {
//     return this.isLoggedIn;
//   }

// }


import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  isLoggedIn = false;

  login(username: string, password: string) {

    const data = localStorage.getItem('user');

    if (!data) {
      return false;
    }

    const user = JSON.parse(data);

    if (username === user.username && password === user.password) {

      this.isLoggedIn = true;

      localStorage.setItem('isLoggedIn', 'true');

      return true;
    }

    return false;
  }

  logout() {

    this.isLoggedIn = false;

    localStorage.removeItem('isLoggedIn');
  }

  checkLogin() {

    return localStorage.getItem('isLoggedIn') === 'true';
  }

}