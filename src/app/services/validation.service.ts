import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ValidationService {

  getMessages(field: string): string {
    const messages: any = {
      username: 'Username is required',
      password: 'Password is required',
      email: 'Email is required'
    }
    return messages[field] || 'Invalid input';

  }

  isEmpty(value: string): boolean {
    return !value || value.trim() === '';
  }
}
