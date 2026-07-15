import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ServicioMedicoService } from '../../services/servicio-medico';

@Component({
  selector: 'app-tarifario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarifario.html',
  styleUrl: './tarifario.css'
})
export class TarifarioComponent implements OnInit {
  productos: any[] = [];
  username = '';
  password = '';
  isLoggedIn = false;
  isGuest = false;
  errorMsg = '';
  categoriaProducto = '';

  idSeleccionado: number | null = null;
  nombreProducto = '';
  precioProducto: number = 0;
  editando = false;

  constructor(private servicioMedico: ServicioMedicoService) {}

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      const sesionActiva = localStorage.getItem('isLoggedIn');
      const tokenGuardado = localStorage.getItem('token');
      const modoInvitado = localStorage.getItem('isGuest');

      if (sesionActiva === 'true' && tokenGuardado) {
        this.isLoggedIn = true;
        this.cargarTabla(); 
      } else if (modoInvitado === 'true') {
        this.isGuest = true;
        this.cargarTablaComoInvitado(); 
      }
    }
  }

  // INTERCEPTOR DE ERRORES DE AUTENTICACIÓN
  // Si el servidor nos rebota con 401 o 403, destruimos la sesión y mandamos al login
  private manejarErrorAutorizacion(err: any): void {
    console.error('Error detectado en la petición:', err);
    if (err.status === 401 || err.status === 403) {
      alert('Tu sesión ha expirado (límite de tiempo alcanzado). Por favor, inicia sesión nuevamente.');
      this.salir(); // Borra localStorage, token y regresa a la vista de login
    } else {
      alert('Ocurrió un error inesperado en el servidor.');
    }
  }

  ejecutarLogin(): void {
    const credenciales = { 
      username: this.username.trim(), 
      password: this.password.trim() 
    };

    this.servicioMedico.login(credenciales).subscribe({
      next: () => {
        this.isLoggedIn = true;
        this.isGuest = false;
        this.errorMsg = '';
        
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.removeItem('isGuest');

        this.cargarTabla();
      },
      error: (err) => {
        this.errorMsg = 'Usuario o contraseña incorrectos en el sistema.';
        console.error('Error de login:', err);
      }
    });
  }

  ingresarComoInvitado(): void {
    this.isGuest = true;
    this.isLoggedIn = false;
    this.errorMsg = '';
    
    localStorage.setItem('isGuest', 'true');
    localStorage.removeItem('isLoggedIn');

    this.cargarTablaComoInvitado();
  }

  cargarTablaComoInvitado(): void {
    this.servicioMedico.obtenerTarifarioPublico().subscribe({
      next: (data) => this.productos = data,
      error: (err) => {
        console.warn('Backend requiere autenticación para GET. Cargando vista pública local:', err);
        this.productos = [
          { id: 1, nombre: 'Hemograma Completo', categoria: 'Laboratorio Clínico', precio: 35.00 },
          { id: 2, nombre: 'Radiografía de Tórax', categoria: 'Radiología', precio: 85.00 },
          { id: 3, nombre: 'Consulta General - Dr. Phillips', categoria: 'Medicina Integrada', precio: 65.50 }
        ];
      }
    });
  }

  cargarTabla(): void {
    this.servicioMedico.obtenerTarifario().subscribe({
      next: (data) => this.productos = data,
      error: (err) => this.manejarErrorAutorizacion(err) // <-- Protegido
    });
  }

  prepararEditar(producto: any): void {
    this.idSeleccionado = producto.id;
    this.nombreProducto = producto.nombre;
    this.categoriaProducto = producto.categoria || 'Medicina General';
    this.precioProducto = producto.precio;
    this.editando = true;
  }

  limpiarFormulario(): void {
    this.idSeleccionado = null;
    this.nombreProducto = '';
    this.precioProducto = 0;
    this.editando = false;
  }

  guardarProducto(): void {
    if (!this.nombreProducto || !this.precioProducto || this.precioProducto <= 0) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    if (!this.categoriaProducto) {
      this.categoriaProducto = 'Medicina General';
    }

    const payload = { 
      nombre: this.nombreProducto, 
      categoria: this.categoriaProducto,
      precio: Number(this.precioProducto) 
    };

    if (this.editando && this.idSeleccionado !== null) {
      this.servicioMedico.actualizarProducto(this.idSeleccionado, payload).subscribe({
        next: () => { this.cargarTabla(); this.limpiarFormulario(); },
        error: (err) => this.manejarErrorAutorizacion(err) // <-- Protegido
      });
    } else {
      this.servicioMedico.crearProducto(payload).subscribe({
        next: () => { this.cargarTabla(); this.limpiarFormulario(); },
        error: (err) => this.manejarErrorAutorizacion(err) // <-- Protegido
      });
    }
  }

  salir(): void {
    this.isLoggedIn = false;
    this.isGuest = false;
    this.username = '';
    this.password = '';
    this.productos = [];
    
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('isGuest');
    this.servicioMedico.limpiarToken();

    this.limpiarFormulario();
  }
}