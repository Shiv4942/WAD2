import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  providers: [AuthService],
  templateUrl: './login.html'
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {
    console.log('LoginComponent initialized');
  }

  testNavigation() {
    console.log('Test navigation clicked');
    this.router.navigate(['/register']);
  }

  onSubmit() {
    console.log('Login attempt with:', this.email, this.password);
    const success = this.auth.login(this.email, this.password);
    console.log('Login success:', success);

    if (success) {
      alert('Login Successful');
      this.router.navigate(['/profile']);
    } else {
      alert('Invalid Credentials');
    }
  }
}
