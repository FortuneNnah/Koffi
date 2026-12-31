import { useEffect, useState } from "react";
import "./App.css";

const menuItems = [
  {
    name: "The Koffi Latte",
    detail: "Double espresso, silky steamed milk",
    price: "₦3,800",
    category: "coffee",
    image: "/images/latte-art.webp",
    tag: "HOUSE FAVOURITE",
  },
  {
    name: "Midnight Brew",
    detail: "A bold, slow-sipped black coffee",
    price: "₦3,000",
    category: "coffee",
    image: "/images/black-coffee.webp",
    tag: "FOR THE PURISTS",
  },
  {
    name: "Cocoa Cloud",
    detail: "Espresso, warm milk, dark chocolate",
    price: "₦4,200",
    category: "specials",
    image: "/images/cafe-cups.webp",
    tag: "A LITTLE INDULGENCE",
  },
  {
    name: "Sunlit Cappuccino",
    detail: "Rich espresso with a soft, airy finish",
    price: "₦4,000",
    category: "specials",
    image: "/images/sunny-lattes.webp",
    tag: "WORTH WAKING UP FOR",
  },
];

const categories = ["all", "coffee", "specials"];

function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const revealNodes = document.querySelectorAll(
      ".story, .menu-top, .menu-toolbar, .menu-card, .quote-photo, .quote-copy, .visit-left, .visit-details, .footer-main"
    );

    revealNodes.forEach((node, index) => {
      node.classList.add("reveal");
      if (node.classList.contains("menu-card")) {
        node.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -35px 0px" }
    );

    revealNodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const visibleItems = menuItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  function handleSubscribe(event) {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Koffi home">
          koffi<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "×" : "☰"}
        </button>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>The menu</a>
          <a href="#visit" onClick={() => setMenuOpen(false)}>Find us</a>
          <a className="nav-cta" href="#menu" onClick={() => setMenuOpen(false)}>
            Get your Koffi <span>↗</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy intro-reveal">
          <p className="eyebrow"><span className="eyebrow-line" /> GOOD COFFEE. GOOD COMPANY.</p>
          <h1>A little pause.<br /><em>A lot of</em> <span>good.</span></h1>
          <p className="hero-description">
            Your favourite corner for slow mornings, familiar faces, and coffee
            worth taking your time over.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#menu">Explore the menu <span>↗</span></a>
            <a className="text-link" href="#story">A taste of our story <span>↓</span></a>
          </div>
          <div className="hero-note">
            <span className="note-star">✳</span>
            <span>Freshly brewed<br />every single day.</span>
          </div>
        </div>

        <div className="hero-visual intro-reveal">
          <div className="hero-photo-wrap">
            <img src="/images/latte-art.webp" alt="Freshly made latte with heart-shaped latte art" />
          </div>
          <div className="photo-stamp">
            <span>MADE WITH</span>
            <strong>♡</strong>
            <span>AND A LITTLE SOUL</span>
          </div>
          <div className="hero-side-caption">A GOOD DAY STARTS HERE — EST. 2024</div>
          <div className="hero-image-index">01 <span>/</span> 04</div>
        </div>
        <div className="hero-bottomline">
          <span>COFFEE FOR THE IN-BETWEEN MOMENTS</span>
          <span className="scroll-cue">SCROLL A LITTLE <span>↓</span></span>
        </div>
      </section>

      <div className="ticker" aria-label="Koffi: freshly brewed, thoughtfully made">
        <div className="ticker-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>FRESHLY BREWED <b>✳</b> THOUGHTFULLY MADE <b>✳</b> ALWAYS ROOM FOR ONE MORE <b>✳</b></span>
          ))}
        </div>
      </div>

      <section className="story section-pad" id="story">
        <div className="section-kicker"><span>01</span> — A NOTE FROM US</div>
        <div className="story-layout">
          <div className="story-heading">
            <h2>More than<br />just a <em>coffee</em><br />kind of place.</h2>
            <div className="story-doodle">✳</div>
          </div>
          <div className="story-content">
            <p className="story-lead">We believe the best things happen when you slow down enough to enjoy them.</p>
            <p>
              The first sip before a busy day. That catch-up that turns into
              three hours. A quiet table, a good playlist, and a cup made just
              the way you like it. That's what Koffi is here for.
            </p>
            <p>
              We're big on good beans, thoughtful little details, and making
              everyone feel like a regular. Come as you are. Stay for another.
            </p>
            <a className="underlined-link" href="#visit">Come get to know us <span>↗</span></a>
          </div>
        </div>
        <div className="story-image-row">
          <img src="/images/two-cups.webp" alt="Two freshly prepared coffees on a cafe table" />
          <div className="story-image-caption">
            <span>THE BEST CONVERSATIONS</span>
            <strong>START OVER COFFEE.</strong>
          </div>
          <img src="/images/takeaway.webp" alt="Koffi takeaway coffee cup surrounded by coffee beans" />
        </div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="menu-top">
          <div>
            <div className="section-kicker"><span>02</span> — THE GOOD STUFF</div>
            <h2>Made to be<br /><em>sipped slowly.</em></h2>
          </div>
          <p className="menu-intro">A few familiar favourites, a little something different, and always a reason to come back.</p>
        </div>

        <div className="menu-toolbar">
          <span className="menu-label">A CUP WITH YOUR NAME ON IT</span>
          <div className="filter-tabs" aria-label="Filter menu">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "filter-tab active" : "filter-tab"}
                onClick={() => setActiveCategory(category)}
              >
                {category === "all" ? "Everything" : category === "coffee" ? "Coffee" : "House specials"}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          {visibleItems.map((item, index) => (
            <article className="menu-card" key={item.name}>
              <div className="menu-card-image">
                <img src={item.image} alt={item.name} />
                <span className="menu-number">0{index + 1}</span>
              </div>
              <div className="menu-card-meta"><span>{item.tag}</span><span>{item.price}</span></div>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
        <div className="menu-footnote"><span>✳</span> GOOD THINGS TAKE A LITTLE TIME. WE'LL MAKE IT WORTH IT.</div>
      </section>

      <section className="quote-section">
        <div className="quote-photo">
          <img src="/images/sunny-lattes.webp" alt="Two beautifully poured coffees in the afternoon sun" />
        </div>
        <div className="quote-copy">
          <span className="quote-mark">“</span>
          <blockquote>Some of life's<br />best moments<br />come in <em>small cups.</em></blockquote>
          <span className="quote-credit">— A KOFFI KIND OF THOUGHT</span>
        </div>
      </section>

      <section className="visit-section section-pad" id="visit">
        <div className="visit-left">
          <div className="section-kicker"><span>03</span> — YOUR TABLE'S WAITING</div>
          <h2>See you<br /><em>in a bit?</em></h2>
          <p>Drop by for your usual, try something new, or just take five. There's always a little room at Koffi.</p>
          <a className="button button-light" href="mailto:hello@koffi.cafe">Let's make it a date <span>↗</span></a>
        </div>
        <div className="visit-details">
          <div className="visit-detail">
            <span className="detail-label">COME FIND US</span>
            <strong>Your neighbourhood,<br />your new favourite spot.</strong>
            <span className="detail-small">Address details coming soon</span>
          </div>
          <div className="visit-detail">
            <span className="detail-label">WHEN WE'RE HERE</span>
            <strong>Monday – Sunday</strong>
            <span className="detail-small">8:00 AM – 8:00 PM</span>
          </div>
          <div className="visit-detail">
            <span className="detail-label">SAY HELLO</span>
            <strong>hello@koffi.cafe</strong>
            <span className="detail-small">@koffi.cafe</span>
          </div>
        </div>
        <span className="visit-scribble">see you soon ♡</span>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <a className="footer-wordmark" href="#home">koffi<span>.</span></a>
            <p>Good coffee. No rush.</p>
          </div>
          <div className="newsletter">
            <label htmlFor="email">A LITTLE GOODNESS IN YOUR INBOX.</label>
            {subscribed ? (
              <p className="success-message">You're on the list. Talk soon! ♡</p>
            ) : (
              <form onSubmit={handleSubscribe}>
                <input id="email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
                <button type="submit" aria-label="Subscribe">↗</button>
              </form>
            )}
          </div>
          <div className="footer-socials">
            <span>FOLLOW THE GOOD STUFF</span>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok ↗</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 KOFFI. MADE WITH CARE.</span>
          <a href="#home">BACK TO TOP ↑</a>
          <span>TAKE IT SLOW. SIP IT ALL.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
