package pe.edu.utp.backend_hospital.controller;

import pe.edu.utp.backend_hospital.security.JwtTokenProvider;
import pe.edu.utp.backend_hospital.model.Usuario;
import pe.edu.utp.backend_hospital.repository.UsuarioRepository;
import pe.edu.utp.backend_hospital.repository.RolRepository;
import pe.edu.utp.backend_hospital.model.Rol;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Collections;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private RolRepository rolRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // 🚀 ENDPOINT TEMPORAL PARA CREAR EL USUARIO PERFECTO DESDE SPRING BOOT
    @PostMapping("/register")
    public ResponseEntity<?> registrarAdminTemporal() {
        usuarioRepository.findByUsername("admin").ifPresent(u -> usuarioRepository.delete(u));
        
        Rol adminRol = rolRepository.findByNombre("ROLE_ADMIN")
                .orElseGet(() -> {
                    Rol nuevoRol = new Rol();
                    nuevoRol.setNombre("ROLE_ADMIN");
                    return rolRepository.save(nuevoRol);
                });

        Usuario nuevoUsuario = new Usuario();
        nuevoUsuario.setUsername("admin");
        // Aquí el encoder de Spring genera el hash perfecto matemáticamente
        nuevoUsuario.setPassword(passwordEncoder.encode("admin"));
        nuevoUsuario.setNombreCompleto("Jean Jairo Admin");
        nuevoUsuario.setRoles(Collections.singleton(adminRol));

        usuarioRepository.save(nuevoUsuario);

        Map<String, String> response = new HashMap<>();
        response.put("message", "¡Usuario 'admin' con clave 'admin' recreado perfectamente por Spring Boot!");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> autenticarUsuario(@RequestBody Map<String, String> loginRequest) {
        System.out.println("=== INTENTO DE LOGIN ===");
        System.out.println("Username recibido de Postman: [" + loginRequest.get("username") + "]");
        System.out.println("Password recibido de Postman: [" + loginRequest.get("password") + "]");

        try {
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                    loginRequest.get("username"),
                    loginRequest.get("password")
                )
            );

            System.out.println("¡Autenticación exitosa en Spring Security para: " + authentication.getName() + "!");

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = tokenProvider.generarToken(authentication);

            Map<String, Object> response = new HashMap<>();
            response.put("token", jwt);
            response.put("type", "Bearer");
            
            return ResponseEntity.ok(response);
            
        } catch (BadCredentialsException e) {
            System.out.println("❌ ERROR: Contraseña incorrecta según el PasswordEncoder");
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("message", "Credenciales incorrectas");
            return ResponseEntity.status(401).body(errorResponse);
        } catch (Exception e) {
            System.out.println("❌ OTRA EXCEPCIÓN: " + e.getMessage());
            e.printStackTrace();
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("message", "Error interno: " + e.getMessage());
            return ResponseEntity.status(500).body(errorResponse);
        }
    }
}