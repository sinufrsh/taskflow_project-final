import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  loginUser() {
    this.auth.login({ email: this.email, password: this.password })
      .subscribe({
        next: (token: string) => {

          // ✅ STORE JWT TOKEN
          localStorage.setItem("token", token);

          // ✅ STORE EMAIL (IMPORTANT)
          localStorage.setItem("email", this.email);

          // ✅ NAVIGATE + REMOVE LOGIN FROM HISTORY
          this.router.navigate(['/dashboard'], { replaceUrl: true });
        },
        error: () => alert("Invalid credentials")
      });
  }
}