import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  register(user: any) {
    console.log('AuthService: Registering user', user);
    localStorage.setItem('registeredUser', JSON.stringify(user));
    console.log('AuthService: User stored in localStorage');
  }

  login(email: string, password: string): boolean {
    console.log('AuthService: Login attempt', email, password);
    const user = JSON.parse(localStorage.getItem('registeredUser') || '{}');
    console.log('AuthService: Retrieved user from localStorage', user);

    if (user.email === email && user.password === password) {
      console.log('AuthService: Login successful');
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      return true;
    }
    console.log('AuthService: Login failed - email or password mismatch');
    return false;
  }

  getLoggedInUser() {
    return JSON.parse(localStorage.getItem('loggedInUser') || '{}');
  }

  logout() {
    localStorage.removeItem('loggedInUser');
  }
}
