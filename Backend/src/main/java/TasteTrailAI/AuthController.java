package TasteTrailAI;

import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.SecurityContextRepository;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final SecurityContextRepository securityContextRepository;

    public AuthController(
            UserService userService,
            SecurityContextRepository securityContextRepository) {
        this.userService = userService;
        this.securityContextRepository = securityContextRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @Valid @RequestBody RegisterRequest request) {

        try {
            String message = userService.registerUser(
                request.name(),
                request.email(),
                request.password()
            );

            return ResponseEntity.status(201)
                .body(Map.of("message", message));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletRequest httpRequest,
            HttpServletResponse httpResponse) {

        try {
            User user = userService.loginUser(
                request.email(),
                request.password()
            );

            httpRequest.getSession(true);
            httpRequest.changeSessionId();
            new org.springframework.security.web.csrf
    .HttpSessionCsrfTokenRepository()
    .saveToken(null, httpRequest, httpResponse);

            var authentication =
                new UsernamePasswordAuthenticationToken(
                    user.getEmail(),
                    null,
                    List.of(new SimpleGrantedAuthority("ROLE_USER"))
                );

            var context = SecurityContextHolder.createEmptyContext();

            context.setAuthentication(authentication);
            SecurityContextHolder.setContext(context);

            securityContextRepository.saveContext(
                context, httpRequest, httpResponse
            );

            return ResponseEntity.ok(Map.of(
                "message", "Login successful!",
                "name", user.getName(),
                "email", user.getEmail()
            ));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(401)
                .body(Map.of("message", "Invalid email or password"));
        }
    }
    @GetMapping("/profile")
public ResponseEntity<?> profile(
        java.security.Principal principal) {

    return ResponseEntity.ok(Map.of(
        "email", principal.getName()
    ));
}
@GetMapping("/csrf")
public ResponseEntity<?> csrf(
        org.springframework.security.web.csrf.CsrfToken token) {

    return ResponseEntity.ok(Map.of(
        "token", token.getToken(),
        "headerName", token.getHeaderName()
    ));
}
}