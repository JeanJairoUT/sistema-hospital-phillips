package pe.edu.utp.backend_hospital.repository;

import pe.edu.utp.backend_hospital.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByUsername(String username); // <-- Verifica que esté tal cual
}