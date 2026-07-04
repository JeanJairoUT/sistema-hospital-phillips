package pe.edu.utp.backend_hospital.controller;

import pe.edu.utp.backend_hospital.model.ServicioMedico;
import pe.edu.utp.backend_hospital.service.ServicioMedicoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ServicioMedicoController {

    @Autowired
    private ServicioMedicoService service;

    @GetMapping
    public List<ServicioMedico> obtenerTarifario() {
        return service.listarTodos();
    }

    @PostMapping
    public ResponseEntity<ServicioMedico> registrarServicio(@RequestBody ServicioMedico servicio) {
        return ResponseEntity.ok(service.guardar(servicio));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ServicioMedico> modificarServicio(@PathVariable Long id, @RequestBody ServicioMedico servicio) {
        return ResponseEntity.ok(service.actualizar(id, servicio));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> darDeBajaServicio(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}