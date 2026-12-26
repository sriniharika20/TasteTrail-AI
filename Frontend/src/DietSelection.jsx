import "./DietSelection.css";

const diets = [
  {
    name: "Vegetarian",
    label: "FRESH & FLAVOURFUL",
    description:
      "Discover vibrant vegetables, paneer, grains and delicious dairy-based dishes.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=90",
    type: "veg",
    icon: "🌱",
  },
  {
    name: "Non-Vegetarian",
    label: "BOLD & SAVOURY",
    description:
      "Explore delicious chicken, mutton, fish, seafood and egg dishes.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=90",
    type: "nonveg",
    icon: "🍗",
  },
];

function DietSelection({
  country,
  onSelectDiet,
  onBack,
}) {
  return (
    <div className="diet-page">
      <header className="diet-navbar">
        <span className="diet-brand">TasteTrail AI</span>

        <button className="diet-back" onClick={onBack}>
          ← Change country
        </button>
      </header>

      <div className="diet-heading">
        <span className="diet-step">
        
        </span>

        <h1>What suits your taste?</h1>

        <p>
          Discover the flavours of {country}, your way.
        </p>
      </div>

      <div className="diet-grid">
        {diets.map((diet) => (
          <button
            key={diet.type}
            className={`diet-card ${diet.type}`}
            onClick={() => onSelectDiet(diet.name)}
          >
            <div className="diet-image">
              <img src={diet.image} alt={diet.name} />
              <span className="diet-icon">
                {diet.icon}
              </span>
            </div>

            <div className="diet-content">
              <span className="diet-label">
                {diet.label}
              </span>

              <h2>{diet.name}</h2>

              <p>{diet.description}</p>

              <div className="diet-explore">
                <span>Explore dishes</span>
                <span className="diet-arrow">↗</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <p className="diet-footer">
        Your preferences. Your flavours. Your journey.
      </p>
    </div>
  );
}

export default DietSelection;