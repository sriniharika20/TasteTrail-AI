import { useEffect, useRef, useState } from "react";
import "./TasteAssistant.css";
import TasteFingerprint from "./TasteFingerprint";

const MODES = [
  {
    id: "comfort",
    label: "Comfort Zone",
    description: "Closest to your taste",
  },
  {
    id: "explore",
    label: "Explore Something New",
    description: "A balance of familiar and different",
  },
  {
    id: "surprise",
    label: "Surprise Me",
    description: "More different flavours and styles",
  },
];

function modeLabel(id) {
  return (
    MODES.find((mode) => mode.id === id)?.label ||
    "Comfort Zone"
  );
}

// The API returns a 0–100 score. Convert only the displayed value.
function formatRating(score) {
  return (score / 10).toFixed(1);
}

function readProfile(data) {
  if (
    !Array.isArray(data.likedIds) ||
    !Array.isArray(data.dislikedIds) ||
    !data.likedIds.every(Number.isInteger) ||
    !data.dislikedIds.every(Number.isInteger)
  ) {
    throw new Error("Unexpected taste profile response.");
  }

  return data;
}

async function csrfHeaders() {
  const response = await fetch("/api/auth/csrf", {
    credentials: "same-origin",
  });

  if (!response.ok) {
    throw new Error("Unable to retrieve security token.");
  }

  const csrf = await response.json();

  return {
    "Content-Type": "application/json",
    [csrf.headerName]: csrf.token,
  };
}

function TasteAssistant({
  country,
  diet,
  initialDish,
  onBack,
}) {
  const initialTaste = initialDish
    ? `Find dishes like ${initialDish.name}. I enjoy ${initialDish.flavours.join(", ")} flavours and ${initialDish.spiceLevel.toLowerCase()} spice.`
    : "";

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: initialDish
        ? `You selected ${initialDish.name}. I have filled in its taste profile. Send it to discover similar dishes!`
        : `Welcome! Let's discover ${diet.toLowerCase()} dishes from ${country}. Tell me what flavours and ingredients you enjoy.`,
    },
  ]);

  const [input, setInput] = useState(initialTaste);

  const [preferences, setPreferences] = useState("");

  const [recommendations, setRecommendations] =
    useState([]);

  const [seenIds, setSeenIds] = useState([]);

  const [likedIds, setLikedIds] = useState([]);

  const [dislikedIds, setDislikedIds] = useState([]);

  const [profileStatus, setProfileStatus] =
    useState("loading");

  const [savingFeedback, setSavingFeedback] =
    useState(false);

  const [feedbackError, setFeedbackError] =
    useState("");

  const [hasRequested, setHasRequested] =
    useState(false);

  const [globalSearch, setGlobalSearch] =
    useState(false);

  const [selectedMode, setSelectedMode] =
    useState("comfort");

  const [requestedMode, setRequestedMode] =
    useState("comfort");

  const [appliedMode, setAppliedMode] =
    useState("comfort");

  const [modeMessage, setModeMessage] =
    useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const chatRef = useRef(null);
  const resultsRef = useRef(null);

  const busy =
    loading ||
    savingFeedback ||
    profileStatus !== "ready";

  // LOAD CUSTOMER TASTE PROFILE

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
      try {
        const response = await fetch(
          "/api/taste-profile",
          {
            credentials: "same-origin",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(
            "Unable to load your saved taste profile."
          );
        }

        const profile = readProfile(
          await response.json()
        );

        if (controller.signal.aborted) return;

        setLikedIds(profile.likedIds);
        setDislikedIds(profile.dislikedIds);
        setProfileStatus("ready");
      } catch (err) {
        if (controller.signal.aborted) return;

        setFeedbackError(
          err.message +
            " Go back and reopen the assistant to retry."
        );

        setProfileStatus("error");
      }
    }

    loadProfile();

    return () => controller.abort();
  }, []);

  // AUTOMATIC CHAT SCROLLING

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop =
        chatRef.current.scrollHeight;
    }
  }, [messages, loading, error]);

  // Reveal dishes below the chat after a successful recommendation request.
  useEffect(() => {
    if (!loading && !error && recommendations.length > 0 && resultsRef.current) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      resultsRef.current.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [recommendations, loading, error]);

  function addMessage(role, text) {
    setMessages((previous) => [
      ...previous,
      { role, text },
    ]);
  }

  // AI RECOMMENDATION REQUEST

  async function recommend(
    taste,
    exclude,
    likes,
    dislikes,
    exploreOtherCountries = false,
    explorationMode = "comfort"
  ) {
    setLoading(true);
    setError("");
    setHasRequested(true);

    setGlobalSearch(exploreOtherCountries);
    setRequestedMode(explorationMode);
    setModeMessage("");

    try {
      const response = await fetch(
        "/api/recommendations",
        {
          method: "POST",
          credentials: "same-origin",
          headers: await csrfHeaders(),

          body: JSON.stringify({
            country,
            diet,
            exploreOtherCountries,
            explorationMode,
            preferences: taste,
            excludeIds: exclude,
            likedIds: likes,
            dislikedIds: dislikes,
            limit: 5,
          }),
        }
      );

      const data = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
            `Recommendation request failed (${response.status}).`
        );
      }

      if (!Array.isArray(data.recommendations)) {
        throw new Error(
          "Unexpected response from the AI service."
        );
      }

      if (
        explorationMode !== "comfort" &&
        !MODES.some(
          (mode) => mode.id === data.modeApplied
        )
      ) {
        throw new Error(
          "The AI service did not return the exploration mode. Restart the updated Python server and try again."
        );
      }

      const actualMode =
        data.modeApplied || "comfort";

      setAppliedMode(actualMode);

      setModeMessage(data.modeMessage || "");

      const results = data.recommendations;

      setRecommendations(results);

      setSeenIds([
        ...new Set([
          ...exclude,
          ...results.map(
            (item) => item.dish.id
          ),
        ]),
      ]);

      if (results.length > 0) {
        addMessage(
          "assistant",
          `${modeLabel(actualMode)}: here are your ${
            exploreOtherCountries
              ? "international"
              : "personalized"
          } picks. Like or dislike each dish to refine your profile.`
        );
      } else {
        addMessage(
          "assistant",
          "No additional dishes match this search. Try a different mode or preference to start a fresh search."
        );
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // INCLUDE SIMILAR DISH REFERENCE

  function recommendationLikes(taste) {
    const likes = [...likedIds];

    if (
      initialDish &&
      taste === initialTaste &&
      !dislikedIds.includes(initialDish.id)
    ) {
      likes.push(initialDish.id);
    }

    return [...new Set(likes)];
  }

  // START A NEW SEARCH

  async function startSearch(
    exploreOtherCountries
  ) {
    if (busy) return;

    const taste = input.trim() || (exploreOtherCountries ? preferences : "");

    const likes = recommendationLikes(taste);

    if (!taste && likes.length === 0) {
      addMessage(
        "assistant",
        "Enter a taste preference or like at least one dish to get personalized recommendations."
      );

      return;
    }

    const seedIds = initialDish
      ? [initialDish.id]
      : [];

    setPreferences(taste);

    setInput("");

    setRecommendations([]);

    setSeenIds(seedIds);

    setFeedbackError("");

    const scope = exploreOtherCountries
      ? "other cuisines"
      : country;

    addMessage(
      "user",
      `${modeLabel(selectedMode)} · ${scope}: ${
        taste || "Use my taste profile."
      }`
    );

    await recommend(
      taste,
      seedIds,
      likes,
      dislikedIds,
      exploreOtherCountries,
      selectedMode
    );
  }

  // SEARCH SELECTED COUNTRY

  async function handleSubmit(e) {
    e.preventDefault();

    await startSearch(false);
  }

  // SEARCH OTHER COUNTRIES

  async function handleExploreOtherCountries() {
    await startSearch(true);
  }

  // SAVE LIKE AND DISLIKE FEEDBACK

  async function handleFeedback(dishId, liked) {
    if (busy) return;

    setSavingFeedback(true);
    setFeedbackError("");

    try {
      const response = await fetch(
        "/api/taste-profile/feedback",
        {
          method: "POST",
          credentials: "same-origin",
          headers: await csrfHeaders(),

          body: JSON.stringify({
            dishId,
            liked,
          }),
        }
      );

      const data = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to save your feedback."
        );
      }

      const profile = readProfile(data);

      setLikedIds(profile.likedIds);

      setDislikedIds(profile.dislikedIds);
    } catch (err) {
      setFeedbackError(err.message);
    } finally {
      setSavingFeedback(false);
    }
  }

  // LOAD MORE DISHES USING THE SAME MODE

  async function handleMore() {
    if (busy || !hasRequested) return;

    addMessage(
      "user",
      `Show more ${
        globalSearch
          ? "international"
          : "personalized"
      } dishes in ${modeLabel(requestedMode)} mode.`
    );

    await recommend(
      preferences,
      seenIds,
      recommendationLikes(preferences),
      dislikedIds,
      globalSearch,
      requestedMode
    );
  }

  return (
    <div className="assistant-page">
      <header className="assistant-navbar">
        <strong>TasteTrail AI</strong>
        <button type="button" onClick={onBack}>← Back to explore</button>
      </header>

      <section className="assistant-heading">
        <h1>Meet your Taste Assistant.</h1>
        <p>{country} · {diet}</p>
      </section>

      <main className="assistant-layout">
        <section className="chat-panel" aria-label="Taste Assistant">
          <div className="chat-header">
            <span aria-hidden="true">✦</span>
            <div>
              <h2>Taste Assistant</h2>
              <p>Personalized food discovery</p>
            </div>
          </div>

          <div className="chat-messages" ref={chatRef} aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`chat-bubble ${message.role}`}>
                {message.text}
              </div>
            ))}
            {loading && (
              <div className="chat-bubble assistant">
                Finding your flavour matches...
              </div>
            )}
            {error && <p role="alert" className="assistant-error">{error}</p>}
          </div>

          <div className="quick-preferences">
            {[
              "Creamy and mild",
              "Spicy and smoky",
              "Tangy and crispy",
              "Rich and savoury",
            ].map((taste) => (
              <button
                type="button"
                key={taste}
                disabled={busy}
                onClick={() => setInput(taste)}
              >
                {taste}
              </button>
            ))}
          </div>

          <div className="assistant-settings">
            <details>
              <summary>Exploration mode: {modeLabel(selectedMode)}</summary>
              <fieldset className="assistant-mode-options">
                <legend>Choose your discovery style</legend>
                {MODES.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={selectedMode === mode.id}
                    disabled={busy}
                    onClick={() => setSelectedMode(mode.id)}
                  >
                    <strong>{mode.label}</strong>
                    <span>{mode.description}</span>
                  </button>
                ))}
              </fieldset>
            </details>
            {profileStatus === "ready" && (
              <details>
                <summary>✦ My Taste Fingerprint</summary>
                <TasteFingerprint likedIds={likedIds} dislikedIds={dislikedIds} />
              </details>
            )}
          </div>
          {profileStatus === "loading" && (
            <p className="assistant-profile-status" role="status">
              Loading your saved taste profile...
            </p>
          )}
          {feedbackError &&
            (!hasRequested || (recommendations.length === 0 && !!error)) && (
              <p role="alert" className="assistant-error chat-feedback-error">
                {feedbackError}
              </p>
            )}

          <form className="chat-input" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell me what you are craving..."
              aria-label="Your food preferences"
              disabled={busy}
            />
            <button type="submit" disabled={busy}>
              {loading ? "Finding..." : "Send ↗"}
            </button>
          </form>
        </section>

        {hasRequested && (recommendations.length > 0 || (!loading && !error)) && (
          <section
            className="recommendation-panel"
            ref={resultsRef}
            aria-label="Dish recommendations"
          >
            <div className="assistant-results-heading">
              <h2>
                {globalSearch
                  ? "Your international taste matches"
                  : `Your personalized picks from ${country}`}
              </h2>
              <span className="assistant-results-mode">{modeLabel(appliedMode)}</span>
            </div>
            {modeMessage && (
              <p role="status" className="assistant-mode-message">{modeMessage}</p>
            )}
            {profileStatus === "ready" && (
              <p role="status" className="assistant-profile-status">
                {savingFeedback
                  ? "Saving your feedback..."
                  : `Your taste profile: ${likedIds.length} liked · ${dislikedIds.length} disliked`}
              </p>
            )}
            {feedbackError && (
              <p role="alert" className="assistant-error">{feedbackError}</p>
            )}
            {appliedMode !== "comfort" && recommendations.length > 0 && (
              <p className="assistant-exploration-note">
                Taste match measures compatibility. Exploration score measures how
                different a dish's listed traits are from your liked dishes.
              </p>
            )}

            {recommendations.length > 0 ? (
              <div className="recommendation-grid">
                {recommendations.map((item) => (
                  <article className="recommendation-card" key={item.dish.id}>
                    <div className="recommendation-image">
                      <span aria-hidden="true">🍽️</span>
                      {item.dish.image && (
                        <img
                          src={item.dish.image}
                          alt={item.dish.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      )}
                    </div>
                    <div className="recommendation-content">
                      {(item.dish.imageType === "ai-generated-illustration" ||
                        item.dish.image?.includes("/ai-batch09-")) && (
                        <span className="recommendation-image-credit">AI-generated illustration</span>
                      )}
                      <p className="recommendation-country">{item.dish.country}</p>
                      <h3>{item.dish.name}</h3>

                      {Number.isFinite(item.score) && (
                        <strong className="match-score">
                          ✦ Taste match: {formatRating(item.score)}/10
                        </strong>
                      )}
                      {Number.isFinite(item.noveltyScore) && (
                        <span
                          className="exploration-score"
                          title="Difference from your liked dishes, based on listed flavours, ingredients and cooking styles."
                        >
                          Exploration score: {formatRating(item.noveltyScore)}/10
                        </span>
                      )}

                      <p>{item.dish.description}</p>
                      <p>{item.dish.flavours.join(" · ")}</p>
                      {item.reasons?.length > 0 && (
                        <small className="recommendation-reason">
                          {item.reasons.join(" · ")}
                        </small>
                      )}
                      <div className="recommendation-feedback">
                        <button
                          type="button"
                          className="like-button"
                          aria-label={`Like ${item.dish.name}`}
                          aria-pressed={likedIds.includes(item.dish.id)}
                          disabled={busy}
                          onClick={() => handleFeedback(item.dish.id, true)}
                        >
                          {likedIds.includes(item.dish.id) ? "✓ Liked" : "👍 Like"}
                        </button>
                        <button
                          type="button"
                          className="dislike-button"
                          aria-label={`Dislike ${item.dish.name}`}
                          aria-pressed={dislikedIds.includes(item.dish.id)}
                          disabled={busy}
                          onClick={() => handleFeedback(item.dish.id, false)}
                        >
                          {dislikedIds.includes(item.dish.id) ? "✓ Disliked" : "👎 Dislike"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="recommendation-empty">
                No dishes matched this search. Try another preference or explore
                other cuisines.
              </div>
            )}

            <div className="assistant-results-actions">
              {recommendations.length > 0 && (
                <button
                  className="assistant-more"
                  type="button"
                  disabled={busy}
                  onClick={handleMore}
                >
                  {loading ? "Finding..." : `More ${modeLabel(requestedMode)} dishes →`}
                </button>
              )}
              <button
                className="assistant-explore"
                type="button"
                disabled={busy}
                onClick={handleExploreOtherCountries}
              >
                🌍 Explore other cuisines
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default TasteAssistant;
