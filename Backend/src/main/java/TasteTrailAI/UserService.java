package TasteTrailAI;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.Locale;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public String registerUser(String name, String email,
                               String password) {

        email = email.trim().toLowerCase(Locale.ROOT);
        if (password.getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72) {
    throw new IllegalArgumentException(
        "Password must not exceed 72 bytes"
    );
}

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                "Email is already registered"
            );
        }

        User user = new User();

        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));

        userRepository.save(user);

        return "Registration successful!";
    }
    public User loginUser(String email, String password) {

    email = email.trim().toLowerCase(Locale.ROOT);

    User user = userRepository.findByEmail(email)
        .orElseThrow(() ->
            new IllegalArgumentException("Invalid email or password")
        );

    if (password.getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72
            || !passwordEncoder.matches(password, user.getPassword())) {
        throw new IllegalArgumentException(
            "Invalid email or password"
        );
    }

    return user;
}
}