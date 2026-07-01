import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:8080/api/productos';

  constructor(private http: HttpClient) { }

  // Función auxiliar para obtener las cabeceras con el token Basic Auth guardado
  private getAuthHeaders(): HttpHeaders {
    const token = sessionStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': token ? token : ''
    });
  }

  // GET - Listar todo el tarifario
  getProductos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  // POST - Crear un nuevo servicio médico
  createProducto(producto: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, producto, { headers: this.getAuthHeaders() });
  }

  // PUT - Actualizar un servicio médico
  updateProducto(id: number, producto: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, producto, { headers: this.getAuthHeaders() });
  }

  // DELETE - Eliminar un servicio médico
  deleteProducto(id: number): Observable<any> {
    return this.http.delete<any>(`${`${this.apiUrl}/${id}`}`, { headers: this.getAuthHeaders() });
  }
}