package pe.edu.utp.backend_hospital.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;
import java.util.stream.Collectors;

@Component
public class JwtTokenProvider {
   // Se cambia la firma de la clave super segura de desarrollo del Hospital Phillips
   private final String JWT_SECRET = "CentroDeSaludCarlosPhillipsClaveSecretaSuperSegura2026";
   
   // Cambiado de 86400000L (24 horas) a 900000L (15 minutos)
   private final long JWT_EXPIRATION_TIME = 30000L; 

   public JwtTokenProvider() {
   }

   private Key getSigningKey() {
      return Keys.hmacShaKeyFor(JWT_SECRET.getBytes());
   }

   public String generarToken(Authentication authentication) {
      String username = authentication.getName();
      Date fechaActual = new Date();
      
      // La fecha de expiración ahora sumará exactamente 15 minutos a la hora actual
      Date fechaExpiracion = new Date(fechaActual.getTime() + JWT_EXPIRATION_TIME);
      
      String roles = (String)authentication.getAuthorities().stream()
            .map(GrantedAuthority::getAuthority)
            .collect(Collectors.joining(","));
            
      return Jwts.builder()
            .setSubject(username)
            .claim("roles", roles)
            .setIssuedAt(fechaActual)
            .setExpiration(fechaExpiracion)
            .signWith(this.getSigningKey(), SignatureAlgorithm.HS256)
            .compact();
   }

    public String getUsernameFromJWT(String token) {
        Claims claims = Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
        return claims.getSubject();
    }

    public boolean validarToken(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(getSigningKey()).build().parseClaimsJws(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}