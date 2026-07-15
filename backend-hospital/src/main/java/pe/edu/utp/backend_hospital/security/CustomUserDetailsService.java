package pe.edu.utp.backend_hospital.security;

import pe.edu.utp.backend_hospital.model.Usuario;
import pe.edu.utp.backend_hospital.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Override
    public UserDetails loadUserByUsername(String usernameString) throws UsernameNotFoundException {
        Usuario usuario = usuarioRepository.findByUsername(usernameString)
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado con username: " + usernameString));

        // Creamos la lista de permisos en memoria
        List<SimpleGrantedAuthority> authorities = new ArrayList<>();
        
        // HACK DE EMERGENCIA: Si es tu usuario admin, dale el rol de frente
        if ("admin".equals(usuario.getUsername())) {
            authorities.add(new SimpleGrantedAuthority("ROLE_ADMIN"));
        } else {
            authorities.add(new SimpleGrantedAuthority("ROLE_USER"));
        }

        return new User(usuario.getUsername(), usuario.getPassword(), authorities);
    }
}