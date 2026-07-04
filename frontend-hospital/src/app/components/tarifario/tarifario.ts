import { Component, OnInit } from '@angular/core';
import { ServicioMedicoService } from '../../services/servicio-medico'; // Apunta a servicio-medico.ts
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarifario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarifario.html', // Busca a tarifario.html
  styleUrls: ['./tarifario.css']    // Busca a tarifario.css
})
export class TarifarioComponent implements OnInit {

  servicios: any[] = [];
  errorMessage: string = '';

  constructor(private servicioMedicoService: ServicioMedicoService) { }

  ngOnInit(): void {
    this.servicioMedicoService.obtenerTarifario().subscribe({
      next: (data) => {
        this.servicios = data;
        console.log('¡Servicios cargados!', this.servicios);
      },
      error: (err) => {
        this.errorMessage = 'No se pudo conectar al Backend. Verifica Spring Boot y el Token.';
        console.error(err);
      }
    });
  }
}