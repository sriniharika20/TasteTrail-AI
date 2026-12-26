package TasteTrailAI;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/taste-profile")
public class TasteProfileController {

    private final UserRepository userRepository;
    private final DishFeedbackRepository feedbackRepository;

    public TasteProfileController(
            UserRepository userRepository,
            DishFeedbackRepository feedbackRepository) {

        this.userRepository = userRepository;
        this.feedbackRepository = feedbackRepository;
    }

    private User currentUser(Principal principal) {

        if (principal == null) {
            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED
            );
        }

        return userRepository.findByEmail(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED
            ));
    }

    private Map<String, List<Integer>> profile(Long userId) {

        List<DishFeedback> feedback =
            feedbackRepository.findAllByUser_Id(userId);

        List<Integer> likedIds = feedback.stream()
            .filter(DishFeedback::isLiked)
            .map(DishFeedback::getDishId)
            .toList();

        List<Integer> dislikedIds = feedback.stream()
            .filter(item -> !item.isLiked())
            .map(DishFeedback::getDishId)
            .toList();

        return Map.of(
            "likedIds", likedIds,
            "dislikedIds", dislikedIds
        );
    }

    @GetMapping
    public Map<String, List<Integer>> getProfile(
            Principal principal) {

        return profile(currentUser(principal).getId());
    }

    public record FeedbackRequest(
        @NotNull @Positive Integer dishId,
        @NotNull Boolean liked
    ) {}

    @PostMapping("/feedback")
    @Transactional
    public Map<String, List<Integer>> saveFeedback(
            Principal principal,
            @Valid @RequestBody FeedbackRequest request) {

        User user = currentUser(principal);

        DishFeedback feedback = feedbackRepository
            .findByUser_IdAndDishId(
                user.getId(),
                request.dishId()
            )
            .orElseGet(() -> new DishFeedback(
                user,
                request.dishId(),
                request.liked()
            ));

        feedback.setLiked(request.liked());

        feedbackRepository.saveAndFlush(feedback);

        return profile(user.getId());
    }
}