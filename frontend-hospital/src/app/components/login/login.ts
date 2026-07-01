import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(event: Event): void {
    event.preventDefault(); // Evita que la página se recargue sola
    
    if (!this.username || !this.password) {
      this.errorMessage = 'Por favor, complete todos los campos.';
      return;
    }

    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        // Si las credenciales son válidas, Angular lo redirige automáticamente al Tarifario
        this.router.navigate(['/productos']);
      },
      error: (err) => {
        // Manejo de errores en caso de datos incorrectos (401 o 403)
        this.errorMessage = 'Credenciales inválidas. Intente nuevamente.';
        console.error(err);
      }
    });
  }
}