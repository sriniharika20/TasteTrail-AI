import "./CountrySelection.css";

const countries = [
  {
    name: "India",
    flag: "🇮🇳",
    description: "Rich spices and traditional flavours",
  },
  {
    name: "Italy",
    flag: "🇮🇹",
    description: "Classic pasta, pizza and creamy delights",
  },
  {
    name: "South Korea",
    flag: "🇰🇷",
    description: "Bold, spicy and savoury flavours",
  },
  {
    name: "USA",
    flag: "🇺🇸",
    description: "Comfort food and diverse flavours",
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    description: "Fresh ingredients and multicultural cuisine",
  },
  {
    name: "Mexico",
    flag: "🇲🇽",
    description: "Vibrant, tangy and spicy dishes",
  },
];

function CountrySelection({ onSelectCountry }) {
  return (
    <div className="country-page">
      <div className="country-heading">
        <span className="country-brand">TasteTrail AI</span>
      
        <h1>Where would you like to explore?</h1>
        <p>Discover delicious flavours from around the world.</p>
      </div>

      <div className="country-grid">
        {countries.map((country) => (
          <button
            key={country.name}
            className="country-card"
            onClick={() => onSelectCountry(country.name)}
          >
            <span className="country-flag">{country.flag}</span>
            <h2>{country.name}</h2>
            <p>{country.description}</p>
            <span className="country-explore">Explore cuisine →</span>
          </button>
        ))}
      </div>

      <p className="country-footer">
        Six countries. Endless flavours. Your personal taste journey.
      </p>
    </div>
  );
}

export default CountrySelection;