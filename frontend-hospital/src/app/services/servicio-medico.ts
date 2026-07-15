import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServicioMedicoService {

  private apiUrl = 'http://localhost:8080/api/productos'; 
  private loginUrl = 'http://localhost:8080/api/auth/login';
  private token: string = '';

  constructor(private http: HttpClient) {
    // Al dar F5, si estamos en el navegador, recuperamos el token guardado
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('token') || '';
    }
  }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(this.loginUrl, credentials).pipe(
      tap(res => {
        if (res && res.token) {
          this.token = res.token; 
          // GUARDAMOS EL TOKEN EN EL ALMACENAMIENTO DEL NAVEGADOR
          localStorage.setItem('token', res.token);
          console.log('Token JWT guardado en LocalStorage de forma persistente.');
        }
      })
    );
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.token}`
    });
  }

  // Método para borrar el token al dar click en 'Salir'
  limpiarToken(): void {
    this.token = '';
    localStorage.removeItem('token');
  }

  obtenerTarifarioPublico(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  obtenerTarifario(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  crearProducto(producto: { nombre: string; categoria: string; precio: number }): Observable<any> {
    return this.http.post<any>(this.apiUrl, producto, { headers: this.getHeaders() });
  }

  actualizarProducto(id: number, producto: { nombre: string; categoria: string; precio: number }): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, producto, { headers: this.getHeaders() });
  }
}