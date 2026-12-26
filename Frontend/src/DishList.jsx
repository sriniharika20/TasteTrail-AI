import { dishData } from "./dishData";
import "./DishList.css";

function DishList({
  country,
  diet,
  category,
  onSelectDish,
  onBack,
}) {
  const dishes = dishData.filter(
    (dish) =>
      dish.country === country &&
      dish.diet === diet &&
      dish.category === category
  );

  return (
    <div className="dish-page">
      <header className="dish-navbar">
        <span className="dish-brand">TasteTrail AI</span>

        <button className="dish-back" onClick={onBack}>
          ← Back to categories
        </button>
      </header>

      <section className="dish-heading">
        <span className="dish-step">
          
        </span>

        <h1>{category}</h1>

        <p>
          Discover your next favourite dish from {country}.
        </p>

        <div className="dish-preferences">
          <span>🌍 {country}</span>
          <span>{diet === "Vegetarian" ? "🌱" : "🍗"} {diet}</span>
          <span>{dishes.length} dishes</span>
        </div>
      </section>

      <div className="dish-grid">
        {dishes.map((dish) => (
          <button
            key={dish.id}
            className="dish-card"
            onClick={() => onSelectDish(dish)}
          >
            <div className="dish-image">
              <span className="dish-placeholder">🍽️</span>

              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <span
                className={`dish-spice ${dish.spiceLevel.toLowerCase()}`}
              >
                🌶 {dish.spiceLevel}
              </span>
            </div>

            <div className="dish-content">
              <span className="dish-cuisine">
                {dish.cuisine}
              </span>

              <h2>{dish.name}</h2>

              <p>{dish.description}</p>

              <div className="dish-flavours">
                {dish.flavours.map((flavour) => (
                  <span key={flavour}>{flavour}</span>
                ))}
              </div>

              <div className="dish-explore">
                <span>Discover dish</span>
                <span className="dish-arrow">↗</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {dishes.length === 0 && (
        <div className="dish-empty">
          <span>🍽️</span>
          <h2>More flavours are coming!</h2>
          <p>
            We're still expanding our dish collection
            for this category.
          </p>

          <button className="dish-back" onClick={onBack}>
            Explore other categories
          </button>
        </div>
      )}

      <p className="dish-footer">
        Every dish has a story. Discover yours.
      </p>
    </div>
  );
}

export default DishList;