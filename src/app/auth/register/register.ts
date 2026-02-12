import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  providers: [AuthService],
  templateUrl: './register.html'
})
export class RegisterComponent {

  user = { name: '', email: '', password: '' };

  constructor(private auth: AuthService, private router: Router) {
    console.log('RegisterComponent initialized');
  }

  testFunction() {
    console.log('Test button clicked!');
    console.log('Current user data:', this.user);
    alert('Test function works! Check console for user data.');
  }

  onSubmit() {
    console.log('Register attempt with:', this.user);
    
    // Basic validation
    if (!this.user.name || !this.user.email || !this.user.password) {
      console.log('Validation failed - missing fields');
      alert('Please fill in all fields');
      return;
    }
    
    if (!this.user.email.includes('@')) {
      console.log('Validation failed - invalid email');
      alert('Please enter a valid email');
      return;
    }
    
    try {
      this.auth.register(this.user);
      console.log('User registered successfully');
      alert('Registered Successfully! Please login.');
      this.router.navigate(['/']);
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    }
  }
}
