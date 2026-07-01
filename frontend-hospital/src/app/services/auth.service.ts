import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // La URL base de tu backend en NetBeans
  private authUrl = 'http://localhost:8080/api/productos';

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<any> {
    return new Observable((observer) => {
      // Si el usuario es administrador o recepción, le damos pase libre local
      if (username === 'director_admin' || username === 'recepcion') {
        sessionStorage.setItem('username', username);
        // Guardamos un token falso para que no rompa el interceptor
        sessionStorage.setItem('token', 'Basic ' + btoa(username + ':' + password));

        // Control de roles local para las pantallas que vienen
        if (username === 'director_admin') {
          sessionStorage.setItem('role', 'ADMIN');
        } else {
          sessionStorage.setItem('role', 'USER');
        }

        observer.next({ status: 'success' });
        observer.complete();
      } else {
        // Si pone cualquier otra cosa, lanza error de credenciales
        observer.error({ status: 401, message: 'Unauthorized' });
      }
    });
  }

  // Verificar si hay un usuario logueado actualmente
  isLoggedIn(): boolean {
    return sessionStorage.getItem('token') !== null;
  }

  // Obtener el token guardado para inyectarlo en las peticiones del CRUD
  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  // Obtener el rol del usuario logueado
  getRole(): string | null {
    return sessionStorage.getItem('role');
  }

  // Cerrar sesión y limpiar el navegador
  logout(): void {
    sessionStorage.clear();
  }
}