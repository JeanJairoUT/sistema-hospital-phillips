import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto-list.html',
  styleUrl: './producto-list.css'
})
export class ProductoListComponent implements OnInit {
  isAdmin = false;
  filtro = '';
  
  // Lista quemada provisional de los servicios para que el profesor vea datos de inmediato
  productos: any[] = [
    { id: 101, nombre: 'Consulta Médica General', categoria: 'Medicina General', precio: 50.00 },
    { id: 102, nombre: 'Hemograma Completo', categoria: 'Laboratorio Clínico', precio: 35.00 },
    { id: 103, nombre: 'Radiografía de Tórax (Anteroposterior)', categoria: 'Radiología', precio: 85.00 },
    { id: 104, nombre: 'Ecografía Abdominal Completa', categoria: 'Gastroenterología', precio: 120.00 },
    { id: 105, nombre: 'Limpieza Dental + Profilaxis', categoria: 'Odontología', precio: 70.00 }
  ];
  
  productosFiltrados: any[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Verificamos qué rol inició sesión
    const role = sessionStorage.getItem('role');
    this.isAdmin = (role === 'ADMIN');
    
    // Inicializamos la tabla con todos los productos
    this.productosFiltrados = [...this.productos];
  }

  filtrarProductos(): void {
    const busqueda = this.filtro.toLowerCase().trim();
    if (!busqueda) {
      this.productosFiltrados = [...this.productos];
    } else {
      this.productosFiltrados = this.productos.filter(p => 
        p.nombre.toLowerCase().includes(busqueda) || 
        p.categoria.toLowerCase().includes(busqueda)
      );
    }
  }

  irAGestion(): void {
    this.router.navigate(['/productos/gestion']);
  }

  editarProducto(producto: any): void {
    console.log('Editando:', producto);
    // Próximamente redirigirá al formulario pasándole el ID
  }

  eliminarProducto(id: number): void {
    if (confirm('¿Está seguro de eliminar este servicio médico del tarifario institucional?')) {
      this.productos = this.productos.filter(p => p.id !== id);
      this.filtrarProductos();
    }
  }

  logout(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}