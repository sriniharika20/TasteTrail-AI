import { useEffect, useState } from "react";
import "./DishDetails.css";

function DishDetails({
  dish,
  onBack,
  onFindSimilar,
}) {
  const dishId = dish?.id;
  const [feedback, setFeedback] = useState(null);
  const [profileStatus, setProfileStatus] = useState("loading");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!Number.isInteger(dishId)) {
      setProfileStatus("error");
      setError("This dish does not have a valid ID.");
      return;
    }

    const controller = new AbortController();

    setFeedback(null);
    setError("");
    setProfileStatus("loading");

    async function loadTasteProfile() {
      try {
        const response = await fetch("/api/taste-profile", {
          credentials: "same-origin",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load your taste profile.");
        }

        const profile = await response.json();
        if (!Array.isArray(profile.likedIds) ||
            !Array.isArray(profile.dislikedIds)) {
          throw new Error("Unexpected taste profile response.");
        }

        if (controller.signal.aborted) return;

        setFeedback(
          profile.likedIds.includes(dishId)
            ? true
            : profile.dislikedIds.includes(dishId)
              ? false
              : null
        );
        setProfileStatus("ready");
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err.message + " Go back and reopen the dish to retry.");
        setProfileStatus("error");
      }
    }

    loadTasteProfile();
    return () => controller.abort();
  }, [dishId]);

  async function saveFeedback(liked) {
    if (saving || profileStatus !== "ready") return;

    setSaving(true);
    setError("");

    try {
      const csrfResponse = await fetch("/api/auth/csrf", {
        credentials: "same-origin",
      });

      if (!csrfResponse.ok) {
        throw new Error("Unable to retrieve security token.");
      }

      const csrf = await csrfResponse.json();

      const response = await fetch("/api/taste-profile/feedback", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          [csrf.headerName]: csrf.token,
        },
        body: JSON.stringify({ dishId, liked }),
      });

      const profile = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(profile.message || "Unable to save your feedback.");
      }

      if (!Array.isArray(profile.likedIds) ||
          !Array.isArray(profile.dislikedIds)) {
        throw new Error("Unexpected taste profile response.");
      }

      setFeedback(
        profile.likedIds.includes(dishId)
          ? true
          : profile.dislikedIds.includes(dishId)
            ? false
            : null
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!dish) return null;

  return (
    <div className="detail-page">
      <header className="detail-navbar">
        <span className="detail-brand">
          TasteTrail AI
        </span>

        <button
          className="detail-back"
          onClick={onBack}
        >
          ← Back to dishes
        </button>
      </header>

      <main className="detail-layout">
        <div className="detail-visual">
          <span className="detail-placeholder">🍽️</span>

          {dish.image && (
            <img
              src={dish.image}
              alt={dish.name}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}

          <span className="detail-country">
            🌍 {dish.country}
          </span>
        </div>

        <div className="detail-content">
          <span className="detail-kicker">
            DISCOVER YOUR FLAVOUR
          </span>

          <h1>{dish.name}</h1>

          <p className="detail-cuisine">
            {dish.cuisine} Cuisine
          </p>

          <div className="detail-tags">
            <span
              className={
                dish.diet === "Vegetarian"
                  ? "detail-veg"
                  : "detail-nonveg"
              }
            >
              {dish.diet === "Vegetarian" ? "🌱" : "🍗"}
              {" "}{dish.diet}
            </span>

            <span className="detail-spice">
              🌶 {dish.spiceLevel} Spice
            </span>

            <span className="detail-cooking">
              🍳 {dish.cookingStyle}
            </span>
          </div>

          <p className="detail-description">
            {dish.description}
          </p>

          <section className="detail-section">
            <h2>Main ingredients</h2>

            <div className="detail-ingredients">
              {dish.ingredients.map((ingredient) => (
                <span key={ingredient}>
                  {ingredient}
                </span>
              ))}
            </div>

            <p className="detail-note">
              Ingredients may vary depending on the recipe.
            </p>
          </section>

          <section className="detail-section">
            <h2>Flavour profile</h2>

            <div className="detail-flavours">
              {dish.flavours.map((flavour) => (
                <span key={flavour}>
                  {flavour}
                </span>
              ))}
            </div>
          </section>

          <section className="detail-insight">
            <span className="detail-insight-label">
              ✦ TASTE INSIGHT
            </span>

            <h3>Could this be your next favourite?</h3>

            <p>
              If you enjoy{" "}
              {dish.flavours.join(", ").toLowerCase()}{" "}
              flavours and {dish.spiceLevel.toLowerCase()}{" "}
              spice levels, this dish could be a great
              choice for you.
            </p>
          </section>

          <section className="detail-section">
            <h2>Does this dish match your taste?</h2>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "12px",
            }}>
              <button
                type="button"
                aria-label={`Like ${dish.name}`}
                aria-pressed={feedback === true}
                disabled={saving || profileStatus !== "ready"}
                onClick={() => saveFeedback(true)}
                style={{
                  padding: "12px 18px",
                  borderRadius: "10px",
                  border: "1px solid #a9c6af",
                  color: "#315d42",
                  background: feedback === true ? "#d9eedd" : "#fff",
                  fontWeight: 600,
                }}
              >
                {feedback === true ? "✓ Liked" : "👍 Like this dish"}
              </button>

              <button
                type="button"
                aria-label={`Dislike ${dish.name}`}
                aria-pressed={feedback === false}
                disabled={saving || profileStatus !== "ready"}
                onClick={() => saveFeedback(false)}
                style={{
                  padding: "12px 18px",
                  borderRadius: "10px",
                  border: "1px solid #dfb5af",
                  color: "#9e4034",
                  background: feedback === false ? "#fce0db" : "#fff",
                  fontWeight: 600,
                }}
              >
                {feedback === false ? "✓ Disliked" : "👎 Not my taste"}
              </button>
            </div>

            <p className="detail-note" role="status">
              {saving
                ? "Saving your preference..."
                : profileStatus === "loading"
                  ? "Loading your taste profile..."
                  : profileStatus === "ready"
                    ? feedback === null
                      ? "Your feedback helps personalize future recommendations."
                      : "Saved to your personal taste profile."
                    : "Taste profile unavailable."}
            </p>

            {error && (
              <p role="alert" style={{ color: "#b42318" }}>
                {error}
              </p>
            )}
          </section>

          <button
            className="detail-ai-button"
            disabled={saving}
            onClick={() => onFindSimilar(dish)}
          >
            <span>✦ Find more dishes like this</span>
            <span>↗</span>
          </button>
        </div>
      </main>

      <footer className="detail-footer">
        Discover more. Taste differently.
      </footer>
    </div>
  );
}

export default DishDetails;
