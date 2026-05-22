import { Link } from "react-router-dom";

function MenuPage({ items }) {
  const categories = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="menu-page-shell">
      <header className="menu-page-header">
        <div>
          <p className="eyebrow">Full cafe menu</p>
          <h1>All items from C Square Cafe</h1>
          <p>
            Browse the complete menu with names, prices, and attractive photos for every item shown in the cafe menu.
          </p>
        </div>
        <Link to="/" className="primary-button">
          Back to Home
        </Link>
      </header>

      {Object.entries(categories).map(([category, categoryItems]) => (
        <section key={category} className="menu-category">
          <div className="section-heading">
            <span>{category}</span>
            <h2>{categoryItems.length} delicious choices</h2>
          </div>
          <div className="menu-detail-grid">
            {categoryItems.map((item) => (
              <article key={item.name} className="menu-detail-card">
                <img src={item.image} alt={item.name} />
                <div className="menu-detail-copy">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <strong>{item.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default MenuPage;
