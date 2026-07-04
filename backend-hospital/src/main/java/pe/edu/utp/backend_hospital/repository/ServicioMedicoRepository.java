package pe.edu.utp.backend_hospital.repository;

import pe.edu.utp.backend_hospital.model.ServicioMedico;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServicioMedicoRepository extends JpaRepository<ServicioMedico, Long> {
}