package pe.edu.utp.backend_hospital.service;

import pe.edu.utp.backend_hospital.model.ServicioMedico;
import pe.edu.utp.backend_hospital.repository.ServicioMedicoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@SuppressWarnings("all")
public class ServicioMedicoService {

    @Autowired
    private ServicioMedicoRepository repository;

    public List<ServicioMedico> listarTodos() {
        return repository.findAll();
    }

    public ServicioMedico guardar(ServicioMedico servicio) {
        return repository.save(servicio);
    }

    public ServicioMedico actualizar(Long id, ServicioMedico servicioActualizado) {
        return repository.findById(id).map(servicio -> {
            servicio.setNombre(servicioActualizado.getNombre());
            servicio.setCategoria(servicioActualizado.getCategoria());
            servicio.setPrecio(servicioActualizado.getPrecio());
            return repository.save(servicio);
        }).orElseThrow(() -> new RuntimeException("Servicio médico no encontrado con ID: " + id));
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }
}