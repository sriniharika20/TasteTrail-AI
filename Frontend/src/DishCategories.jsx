import { useState } from "react";
import { foodData } from "./foodData";
import { dishData } from "./dishData";
import "./DishCategories.css";

function normalize(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function getCategoryImages(country, diet, category) {
  const matchingDishes = dishData.filter(
    (dish) =>
      normalize(dish.country) === normalize(country) &&
      normalize(dish.diet) === normalize(diet) &&
      normalize(dish.category) === normalize(category) &&
      typeof dish.image === "string" &&
      dish.image.trim() !== ""
  );

  // Prefer existing local photographs.
  // Use labelled AI illustrations when needed.

  const sortedDishes = [...matchingDishes].sort((a, b) => {
    const priority = (dish) => {
      if (dish.image.startsWith("/images/ai-batch09-")) {
        return 1;
      }

      if (dish.image.startsWith("/images/")) {
        return 0;
      }

      return 2;
    };

    return priority(a) - priority(b);
  });

  return [...new Set(sortedDishes.map((dish) => dish.image))];
}

function CategoryCover({ images, category, diet, index }) {
  const [imageIndex, setImageIndex] = useState(0);

  const image = images[imageIndex];

  return (
    <div className="category-image">

      <span className="category-placeholder">
        {diet === "Vegetarian" ? "🌿" : "🍽️"}
      </span>

      {image && (
        <img
          key={image}
          src={image}
          alt={
            image.includes("ai-batch09-")
              ? `${category} — AI-generated illustration`
              : category
          }
          loading="lazy"
          onError={() => {
            setImageIndex((previous) => previous + 1);
          }}
        />
      )}

      <span className="category-number">
        {String(index + 1).padStart(2, "0")}
      </span>

    </div>
  );
}

function DishCategories({
  country,
  diet,
  onSelectCategory,
  onBack,
}) {
  const categories = foodData[country]?.[diet] || [];

  return (
    <div className="category-page">

      <header className="category-navbar">

        <span className="category-brand">
          TasteTrail AI
        </span>

        <button
          className="category-back"
          onClick={onBack}
        >
          ← Change preference
        </button>

      </header>

      <section className="category-heading">

        <span className="category-step">
         
        </span>

        <h1>What are you craving?</h1>

        <p>
          Discover {diet.toLowerCase()} food
          from {country}.
        </p>

        <div className="category-preferences">

          <span>🌍 {country}</span>

          <span>
            {diet === "Vegetarian" ? "🌱" : "🍗"}
            {" "}{diet}
          </span>

        </div>

      </section>

      <div className="category-grid">

        {categories.map((category, index) => {
          const images = getCategoryImages(
            country,
            diet,
            category
          );

          return (
            <button
              key={`${country}-${diet}-${category}`}
              className="category-card"
              onClick={() => onSelectCategory(category)}
            >

              <CategoryCover
                images={images}
                category={category}
                diet={diet}
                index={index}
              />

              <div className="category-content">

                <span className="category-label">
                  DISCOVER YOUR NEXT FAVOURITE
                </span>

                <h2>{category}</h2>

                <div className="category-explore">
                  <span>Explore dishes</span>
                  <span>↗</span>
                </div>

              </div>

            </button>
          );
        })}

      </div>

      <p className="category-footer">
        Follow your cravings. Discover your taste.
      </p>

    </div>
  );
}

export default DishCategories;