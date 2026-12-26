import { dishData } from "./dishData";

function TasteFingerprint({ likedIds = [], dislikedIds = [] }) {
  const likedDishes = dishData.filter((dish) =>
    likedIds.includes(dish.id)
  );

  const dislikedDishes = dishData.filter((dish) =>
    dislikedIds.includes(dish.id)
  );

  const totalRatings = likedDishes.length + dislikedDishes.length;

  function getStats(getValues) {
    const stats = new Map();

    function record(dishes, rating) {
      dishes.forEach((dish) => {
        const values = new Set(getValues(dish));

        values.forEach((value) => {
          if (!value) return;

          if (!stats.has(value)) {
            stats.set(value, {
              name: value,
              liked: 0,
              disliked: 0,
            });
          }

          stats.get(value)[rating]++;
        });
      });
    }

    record(likedDishes, "liked");
    record(dislikedDishes, "disliked");

    return [...stats.values()].sort(
      (a, b) =>
        b.liked + b.disliked -
        (a.liked + a.disliked) ||
        b.liked - a.liked
    );
  }

  const flavours = getStats((dish) => dish.flavours).slice(0, 6);

  const spices = getStats((dish) => [dish.spiceLevel]);

  const ingredients = getStats((dish) => dish.ingredients).slice(0, 5);

  function renderStats(items) {
    return items.map((item) => {
      const total = item.liked + item.disliked;

      return (
        <div className="fingerprint-stat" key={item.name}>
          <div className="fingerprint-stat-label">
            <strong>{item.name}</strong>

            <span>
              {item.liked} liked · {item.disliked} disliked
            </span>
          </div>

          <div className="fingerprint-track">
            <div
              className="fingerprint-positive"
              style={{
                width: `${(item.liked / total) * 100}%`,
              }}
            />

            <div
              className="fingerprint-negative"
              style={{
                width: `${(item.disliked / total) * 100}%`,
              }}
            />
          </div>
        </div>
      );
    });
  }

  return (
    <section className="taste-fingerprint">
      <span className="fingerprint-kicker">
        ✦ YOUR PERSONAL TASTE
      </span>

      <h2>My Taste Fingerprint</h2>

      <p>
        Discover patterns in the dishes you like and dislike.
      </p>

      <div className="fingerprint-summary">
        <span>👍 {likedDishes.length} liked</span>
        <span>👎 {dislikedDishes.length} disliked</span>
      </div>

      {totalRatings === 0 ? (
        <p>
          Like or dislike dishes to start building your taste
          fingerprint.
        </p>
      ) : (
        <>
          {totalRatings < 5 && (
            <p className="fingerprint-note">
              Your profile is still developing. Rate more dishes
              to discover stronger taste patterns.
            </p>
          )}

          <h3>Flavour patterns</h3>
          {renderStats(flavours)}

          <h3>Spice level patterns</h3>
          {renderStats(spices)}

          <h3>Ingredient patterns</h3>
          {renderStats(ingredients)}

          <p className="fingerprint-note">
            These patterns reflect your rated dishes, not confirmed
            preferences for every individual ingredient or flavour.
          </p>
        </>
      )}
    </section>
  );
}

export default TasteFingerprint;