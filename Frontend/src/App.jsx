import { useEffect, useState } from "react";
import "./App.css";

import CountrySelection from "./CountrySelection";
import DietSelection from "./DietSelection";
import DishCategories from "./DishCategories";
import DishList from "./DishList";
import DishDetails from "./DishDetails";
import TasteAssistant from "./TasteAssistant";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");

  const [isRegistering, setIsRegistering] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedDiet, setSelectedDiet] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedDish, setSelectedDish] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [similarDish, setSimilarDish] = useState(null);

  useEffect(() => {
    let active = true;

    fetch("/api/auth/profile", {
      credentials: "same-origin",
    })
      .then((response) => {
        if (active) setIsLoggedIn(response.ok);
      })
      .catch(() => {
        if (active) {
          setAuthError("Unable to connect to the server.");
        }
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function authPost(endpoint, body) {
    const csrfResponse = await fetch("/api/auth/csrf", {
      credentials: "same-origin",
    });

    if (!csrfResponse.ok) {
      throw new Error("Unable to retrieve security token.");
    }

    const csrf = await csrfResponse.json();

    const response = await fetch(endpoint, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        [csrf.headerName]: csrf.token,
      },
      body:
        body === undefined
          ? undefined
          : JSON.stringify(body),
    });

    if (!response.ok) {
      const data = await response
        .json()
        .catch(() => ({}));

      throw new Error(
        data.message || `Request failed (${response.status}).`
      );
    }
  }

  async function handleAuth(e) {
    e.preventDefault();

    setAuthError("");
    setAuthSuccess("");
    setIsLoading(true);

    try {
      await authPost(
        isRegistering
          ? "/api/auth/register"
          : "/api/auth/login",
        isRegistering
          ? {
              name: userName.trim(),
              email: email.trim(),
              password,
            }
          : {
              email: email.trim(),
              password,
            }
      );

      setPassword("");

      if (isRegistering) {
        setIsRegistering(false);
        setAuthSuccess(
          "Registration successful! Please log in."
        );
      } else {
        setIsLoggedIn(true);
      }
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  function resetDiscovery() {
    setSelectedCountry("");
    setSelectedDiet("");
    setSelectedCategory("");
    setSelectedDish(null);
    setAssistantOpen(false);
    setSimilarDish(null);
  }

  async function handleLogout() {
    setIsLoading(true);
    setAuthError("");

    try {
      await authPost("/api/auth/logout");

      setIsLoggedIn(false);
      resetDiscovery();

      setUserName("");
      setEmail("");
      setPassword("");
      setIsRegistering(false);
      setAuthSuccess("Logged out successfully.");
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  function openAssistant(dish = null) {
    setSimilarDish(dish);
    setAssistantOpen(true);
  }

  if (checkingSession) {
    return (
      <div className="login-screen">
        <p>Checking your session...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="login-screen">
        <h1>Welcome to TasteTrail AI</h1>

        <p>
          {isRegistering
            ? "Create your account"
            : "Log in to discover your taste."}
        </p>

        <form onSubmit={handleAuth}>
          {isRegistering && (
            <>
              <label htmlFor="userName">Your name</label>

              <input
                id="userName"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                autoComplete="name"
                required
              />
            </>
          )}

          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            minLength={isRegistering ? 8 : undefined}
            autoComplete={
              isRegistering
                ? "new-password"
                : "current-password"
            }
            required
          />

          {authError && (
            <p role="alert" style={{ color: "#b42318" }}>
              {authError}
            </p>
          )}

          {authSuccess && (
            <p role="status" style={{ color: "#18733c" }}>
              {authSuccess}
            </p>
          )}

          <button type="submit" disabled={isLoading}>
            {isLoading
              ? "Please wait..."
              : isRegistering
                ? "Sign Up"
                : "Login"}
          </button>

          <button
            type="button"
            disabled={isLoading}
            onClick={() => {
              setIsRegistering(!isRegistering);
              setAuthError("");
              setAuthSuccess("");
              setPassword("");
            }}
          >
            {isRegistering
              ? "Already have an account? Login"
              : "New here? Sign Up"}
          </button>
        </form>
      </div>
    );
  }

  let page;

  if (assistantOpen && selectedCountry && selectedDiet) {
    page = (
      <TasteAssistant
        country={selectedCountry}
        diet={selectedDiet}
        initialDish={similarDish}
        onBack={() => {
          setAssistantOpen(false);
          setSimilarDish(null);
        }}
      />
    );
  } else if (!selectedCountry) {
    page = (
      <CountrySelection
        onSelectCountry={setSelectedCountry}
      />
    );
  } else if (!selectedDiet) {
    page = (
      <DietSelection
        country={selectedCountry}
        onSelectDiet={setSelectedDiet}
        onBack={resetDiscovery}
      />
    );
  } else if (!selectedCategory) {
    page = (
      <DishCategories
        country={selectedCountry}
        diet={selectedDiet}
        onSelectCategory={setSelectedCategory}
        onBack={() => setSelectedDiet("")}
      />
    );
  } else if (selectedDish) {
    page = (
      <DishDetails
        dish={selectedDish}
        onBack={() => setSelectedDish(null)}
        onFindSimilar={openAssistant}
      />
    );
  } else {
    page = (
      <DishList
        country={selectedCountry}
        diet={selectedDiet}
        category={selectedCategory}
        onSelectDish={setSelectedDish}
        onBack={() => {
          setSelectedCategory("");
          setSelectedDish(null);
        }}
      />
    );
  }

  return (
    <>
      <div
        style={{
          padding: "16px 24px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "flex-end",
          gap: "12px",
        }}
      >
        {selectedCountry && selectedDiet && !assistantOpen && (
          <button
            className="saved-button"
            onClick={() => openAssistant()}
          >
            ✦ AI Taste Assistant
          </button>
        )}

        {selectedCountry && (
          <button
            className="saved-button"
            onClick={resetDiscovery}
          >
            Change country
          </button>
        )}
<a
  href="/image-credits.html"
  target="_blank"
  rel="noopener noreferrer"
  style={{ color: "#a64625", marginRight: "12px" }}
>
  Photo Credits
</a>
        <button
          className="saved-button"
          onClick={handleLogout}
          disabled={isLoading}
        >
          Logout
        </button>
      </div>

      {authError && (
        <p role="alert" style={{ color: "#b42318" }}>
          {authError}
        </p>
      )}

      {assistantOpen && similarDish && (
        <p style={{ textAlign: "center" }}>
          Discover more dishes like {similarDish.name}.
        </p>
      )}

      {page}
    </>
  );
}

export default App;