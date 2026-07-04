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

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Override
    public UserDetails loadUserByUsername(String usernameString) throws UsernameNotFoundException {
        Usuario usuario = usuarioRepository.findByUsername(usernameString)
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado con username: " + usernameString));

        // Aseguramos que los roles tengan el formato que Spring Security espera
        List<SimpleGrantedAuthority> authorities = usuario.getRoles().stream()
                .map(rol -> {
                    String nombreRol = rol.getNombre();
                    if (!nombreRol.startsWith("ROLE_")) {
                        nombreRol = "ROLE_" + nombreRol;
                    }
                    return new SimpleGrantedAuthority(nombreRol);
                })
                .collect(Collectors.toList());

        return new User(usuario.getUsername(), usuario.getPassword(), authorities);
    }
}