package TasteTrailAI;

import jakarta.persistence.*;

@Entity
@Table(
    name = "dish_feedback",
    uniqueConstraints = @UniqueConstraint(
        columnNames = {"user_id", "dish_id"}
    )
)
public class DishFeedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "dish_id", nullable = false)
    private Integer dishId;

    @Column(nullable = false)
    private boolean liked;

    public DishFeedback() {
    }

    public DishFeedback(User user, Integer dishId, boolean liked) {
        this.user = user;
        this.dishId = dishId;
        this.liked = liked;
    }

    public Long getId() {
        return id;
    }

    public Integer getDishId() {
        return dishId;
    }

    public boolean isLiked() {
        return liked;
    }

    public void setLiked(boolean liked) {
        this.liked = liked;
    }
}
