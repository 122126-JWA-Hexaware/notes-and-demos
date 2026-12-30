import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  // Lets grab in the service
  private auth = inject(AuthService)
  // Inject in a Router from the Router Module to allow us to route to the next page
  private router = inject(Router)

  // One signal for each input
  username = signal('')
  password = signal('')

  // Signal for error response
  error = signal('')

  login() {

    // Reset the error every time we log in
    this.error.set('')

    // When we want to log in, we need to call out auth service to send the info and subscribe to the result
    // The subscription to the Observable acts like a promise, we'll give some callbacks for both positive and negative 
    // outcomes
    this.auth.login(this.username(), this.password()).subscribe({
      // Response for positive result is next
      // When we successfully log in, we should be able to route to the recipes page
      // To do this we need a Router
      next: () => this.router.navigate(['/recipes']),

      // Response for error is error
      error: (e) => this.error.set(e.status === 401 ? "Wrong username or password": "Cannot reach the server")
    })
    
  }
}
