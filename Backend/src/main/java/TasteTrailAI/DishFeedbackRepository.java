package TasteTrailAI;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DishFeedbackRepository
        extends JpaRepository<DishFeedback, Long> {

    List<DishFeedback> findAllByUser_Id(Long userId);

    Optional<DishFeedback> findByUser_IdAndDishId(
        Long userId,
        Integer dishId
    );
}
