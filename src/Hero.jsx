// Hero: centred headline above a fan of three cups
export default function Hero({ drinks, onOpen, onJump }) {
  return (
    <section className="hero">
      <h1 className="hero-title">
        <span>Slow pours,</span>
        <span>sharp mornings.</span>
      </h1>
      <p className="hero-lead">
        Flat whites in stoneware, glossy black crema and cold-whisked Kyoto matcha, made to order.
      </p>
      <div className="hero-cta-row">
        <button type="button" className="btn btn-primary" onClick={() => onJump('menu')}>
          Explore the menu
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => onJump('matchmaker')}>
          Find your pour
        </button>
      </div>
      <div className="hero-fan">
        {drinks.map((drink) => (
          <button type="button" className="fan-card" key={drink.id} onClick={() => onOpen(drink)}>
            <img className="fan-media" src={drink.image} alt={drink.name} />
            <span className="fan-label">
              <strong>{drink.name}</strong>
              <span>${drink.price.toFixed(2)}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}