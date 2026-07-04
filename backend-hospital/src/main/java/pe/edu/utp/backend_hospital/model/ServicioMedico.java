package pe.edu.utp.backend_hospital.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "servicios_medicos")
@Data
public class ServicioMedico {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nombre;

    @Column(nullable = false, length = 100)
    private String categoria;

    @Column(nullable = false)
    private Double precio;
}