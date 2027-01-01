import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import './redesign.css';
import Hero from './Hero';
import useReveal from './useReveal';

const IMAGE_BASE = '/images';

const MENU_ITEMS = [
    {
        id: 'velvet-flat-white',
        name: 'Slate Flat White',
        category: 'Hot Espresso',
        price: 5.5,
        roast: 3,
        accent: 'accent-teal',
        image: `${IMAGE_BASE}/latte-art.webp`,
        isCutout: false,
        tag: 'House Signature',
        notes: 'Toasted hazelnut, browned butter, velvety microfoam',
        description:
            'Double ristretto pulled at 9 bars into textured whole or oat milk, finished in handmade stoneware.',
        origin: 'Huila, Colombia',
        temp: '62°C',
        matchProfile: { temperature: 'hot', intensity: 'balanced', vibe: 'creamy' },
    },
    {
        id: 'crema-noir',
        name: 'Crema Noir Long Black',
        category: 'Hot Espresso',
        price: 4.5,
        roast: 5,
        accent: 'accent-amber',
        image: `${IMAGE_BASE}/black-coffee.webp`,
        isCutout: false,
        tag: 'Single Origin',
        notes: 'Dark fig, roasted cacao nib, glossy honey crema',
        description:
            'Unfiltered double espresso floated directly over spring water to lock in thick, aromatic crema bubbles.',
        origin: 'Yirgacheffe, Ethiopia',
        temp: '74°C',
        matchProfile: { temperature: 'hot', intensity: 'bold', vibe: 'pure' },
    },
    {
        id: 'sunlit-rosetta',
        name: 'Garden Honey Latte',
        category: 'Hot Espresso',
        price: 6.0,
        roast: 2,
        accent: 'accent-olive',
        image: `${IMAGE_BASE}/cafe-cups.webp`,
        isCutout: false,
        tag: 'Patio Favorite',
        notes: 'Wildflower honey, sweet almond, delicate cinnamon',
        description:
            'Our sunlit patio staple: bright espresso mellowed with raw blossom honey and silky steamed milk.',
        origin: 'Antigua, Guatemala',
        temp: '64°C',
        matchProfile: { temperature: 'hot', intensity: 'gentle', vibe: 'sweet' },
    },
    {
        id: 'smoked-cocoa-cortado',
        name: 'Smoked Cocoa Cortado',
        category: 'Hot Espresso',
        price: 5.25,
        roast: 4,
        accent: 'accent-amber',
        image: `${IMAGE_BASE}/sunny-lattes.webp`,
        isCutout: false,
        tag: 'Small Pour',
        notes: 'Dutch cocoa, charred cedar, thick golden foam',
        description:
            'Equal parts bold espresso and dense microfoam, crowned with a heavy dusting of dark roasted cocoa.',
        origin: 'Sul de Minas, Brazil',
        temp: '60°C',
        matchProfile: { temperature: 'hot', intensity: 'bold', vibe: 'creamy' },
    },
    {
        id: 'dark-shave-mocha',
        name: 'Dark Shave Mocha',
        category: 'Hot Espresso',
        price: 6.25,
        roast: 4,
        accent: 'accent-teal',
        image: `${IMAGE_BASE}/takeaway.webp`,
        isCutout: false,
        tag: 'Dessert Cup',
        notes: '72% shaved couverture, espresso caramel, sea salt',
        description:
            'Steamed milk whisked over bittersweet ganache and showered with hand-shaved dark chocolate curls.',
        origin: 'Tarrazu, Costa Rica',
        temp: '66°C',
        matchProfile: { temperature: 'hot', intensity: 'balanced', vibe: 'sweet' },
    },
    {
        id: 'amber-drift-iced',
        name: 'Amber Drift Iced Latte',
        category: 'Iced & Cold',
        price: 6.25,
        roast: 3,
        accent: 'accent-amber',
        image: `${IMAGE_BASE}/latte-art.webp`,
        isCutout: true,
        tag: 'Layered Cold',
        notes: 'Salted panela, cold milk ribbon, cinnamon mist',
        description:
            'Crystal-clear cube ice submerged in cold milk, then marbled with slow-poured golden espresso and spice.',
        origin: 'Huila, Colombia',
        temp: '4°C',
        matchProfile: { temperature: 'iced', intensity: 'balanced', vibe: 'creamy' },
    },
    {
        id: 'cold-whip-espresso',
        name: 'Cloud Whip Cold Brew',
        category: 'Iced & Cold',
        price: 6.75,
        roast: 5,
        accent: 'accent-teal',
        image: `${IMAGE_BASE}/sunny-lattes.webp`,
        isCutout: true,
        tag: '18-Hr Steep',
        notes: 'Molasses, cold cream swirl, spiced chantilly cap',
        description:
            'Eighteen-hour dark roast cold brew swirled with sweet cream beneath a tall crown of cinnamon whip.',
        origin: 'Sumatra & Brazil Blend',
        temp: '3°C',
        matchProfile: { temperature: 'iced', intensity: 'bold', vibe: 'sweet' },
    },
    {
        id: 'kyoto-cloud-matcha',
        name: 'Kyoto Cloud Matcha',
        category: 'Matcha & House',
        price: 6.95,
        roast: 1,
        accent: 'accent-matcha',
        image: `${IMAGE_BASE}/cafe-cups.webp`,
        isCutout: true,
        tag: 'Ceremonial',
        notes: 'Sweet umami, chilled milk, whipped matcha snow',
        description:
            'First-harvest Uji matcha hand-whisked to order, poured over ice with vanilla cream and green tea dust.',
        origin: 'Uji, Kyoto',
        temp: '4°C',
        matchProfile: { temperature: 'iced', intensity: 'gentle', vibe: 'creamy' },
    },
    {
        id: 'commuter-kraft-brew',
        name: 'Morning Commute Batch',
        category: 'Matcha & House',
        price: 4.25,
        roast: 3,
        accent: 'accent-olive',
        image: `${IMAGE_BASE}/two-cups.webp`,
        isCutout: false,
        tag: 'Grab & Go',
        notes: 'Brown sugar, toasted pecan, crisp apple finish',
        description:
            'Freshly ground pour-over batch sealed inside our insulated kraft cup with a matte sip lid.',
        origin: 'Rotating Micro-Lot',
        temp: '78°C',
        matchProfile: { temperature: 'hot', intensity: 'gentle', vibe: 'pure' },
    },
];

const CATEGORIES = ['All', 'Hot Espresso', 'Iced & Cold', 'Matcha & House'];

const SIZES = [
    { id: '8oz', label: '8 oz', note: 'Compact', delta: 0 },
    { id: '12oz', label: '12 oz', note: 'Classic', delta: 0.75 },
    { id: '16oz', label: '16 oz', note: 'Generous', delta: 1.5 },
];

const MILKS = [
    { id: 'whole', label: 'Whole Milk', delta: 0 },
    { id: 'oat', label: 'Barista Oat', delta: 0.8 },
    { id: 'almond', label: 'Toasted Almond', delta: 0.8 },
    { id: 'none', label: 'No Milk / Black', delta: 0 },
];

const SHOTS = [
    { id: 1, label: 'Single Shot', delta: 0 },
    { id: 2, label: 'Double (House)', delta: 0 },
    { id: 3, label: 'Triple Kick', delta: 1.25 },
];

const SWEETNESS_LEVELS = ['Unsweetened', 'Light (25%)', 'Balanced (50%)', 'Sweet (100%)'];

const EXTRAS = [
    { id: 'cocoa-dust', label: 'Dutch Cocoa Dust', price: 0.5 },
    { id: 'choco-shave', label: 'Dark Chocolate Shavings', price: 0.9 },
    { id: 'cinnamon-cream', label: 'Cinnamon Cold Foam', price: 1.1 },
    { id: 'honey-drizzle', label: 'Raw Honey Drizzle', price: 0.75 },
];

const MATCH_STEPS = [
    {
        key: 'temperature',
        label: '01 / Temperature',
        prompt: 'How do you want to hold your cup today?',
        options: [
            { value: 'hot', title: 'Warm Ceramic', desc: 'Steamed, cozy, slow-sipped.' },
            { value: 'iced', title: 'Chilled Glass', desc: 'Crisp cubes, layered swirls.' },
        ],
    },
    {
        key: 'intensity',
        label: '02 / Roast Intensity',
        prompt: 'How loud should the espresso speak?',
        options: [
            { value: 'gentle', title: 'Soft & Easy', desc: 'Silky, floral, low bite.' },
            { value: 'balanced', title: 'Velvet Middle', desc: 'Rounded caramel sweetness.' },
            { value: 'bold', title: 'Deep & Bold', desc: 'Dark crema, punchy finish.' },
        ],
    },
    {
        key: 'vibe',
        label: '03 / Flavor Mood',
        prompt: 'Which finish sounds right?',
        options: [
            { value: 'pure', title: 'Clean & Honest', desc: 'Let the bean carry the cup.' },
            { value: 'creamy', title: 'Thick & Silky', desc: 'Dense microfoam or cold milk.' },
            { value: 'sweet', title: 'Rich & Spiced', desc: 'Honey, cocoa, or whipped cream.' },
        ],
    },
];

const FLIGHT_OPTIONS = [
    {
        id: 'espresso-trio',
        name: 'Single-Origin Espresso Trio',
        duration: '45 min • Guided',
        price: '$24 / guest',
        detail: 'Compare Ethiopian washed, Colombian honey, and Brazilian natural side by side.',
    },
    {
        id: 'botanical-cold',
        name: 'Oat & Botanical Iced Flight',
        duration: '45 min • Patio Table',
        price: '$26 / guest',
        detail: 'Amber Drift Latte, Cloud Whip Cold Brew, and Kyoto Cloud Matcha miniatures.',
    },
    {
        id: 'night-roast-cocoa',
        name: 'Night Roast & Dark Chocolate Pairing',
        duration: '60 min • Evening Bar',
        price: '$32 / guest',
        detail: 'Smoked Cocoa Cortado and Dark Shave Mocha paired with single-estate cacao bars.',
    },
];

const TIME_SLOTS = ['09:30 AM', '11:00 AM', '01:30 PM', '03:30 PM', '05:00 PM'];

function formatPrice(value) {
    return `$${value.toFixed(2)}`;
}

function CoffeeMedia({ src, alt, fallbackTitle, isCutout, className, onClick }) {
    const [hasError, setHasError] = useState(false);

    if (hasError) {
        return (
            <div
                className={`media-fallback ${isCutout ? 'is-cutout-frame' : ''} ${className || ''}`}
                onClick={onClick}
                role="img"
                aria-label={alt}
            >
                <span className="media-fallback-mark">Koffi</span>
                <span className="media-fallback-label">{fallbackTitle}</span>
            </div>
        );
    }

    return (
        <div className={`media-shell ${isCutout ? 'is-cutout-frame' : ''} ${className || ''}`} onClick={onClick}>
            <img
                src={src}
                alt={alt}
                className={`media-img ${isCutout ? 'is-cutout-img' : ''}`}
                loading="lazy"
                onError={() => setHasError(true)}
            />
        </div>
    );
}

export default function KoffiApp() {
    useReveal();
    const [activeCategory, setActiveCategory] = useState('All');
    const [scrolled, setScrolled] = useState(false);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    // Matchmaker state
    const [matchChoices, setMatchChoices] = useState({
        temperature: 'hot',
        intensity: 'balanced',
        vibe: 'creamy',
    });

    // Customizer modal state
    const [selectedDrink, setSelectedDrink] = useState(null);
    const [customSize, setCustomSize] = useState('12oz');
    const [customMilk, setCustomMilk] = useState('whole');
    const [customShots, setCustomShots] = useState(2);
    const [customSweetness, setCustomSweetness] = useState('Balanced (50%)');
    const [customExtras, setCustomExtras] = useState([]);
    const [customNote, setCustomNote] = useState('');

    // Order tray state
    const [trayOpen, setTrayOpen] = useState(false);
    const [trayItems, setTrayItems] = useState([]);
    const [pickupName, setPickupName] = useState('');
    const [pickupWindow, setPickupWindow] = useState('ASAP (10–15 min)');
    const [orderTicket, setOrderTicket] = useState(null);
    const [trayError, setTrayError] = useState('');
    const [toastMessage, setToastMessage] = useState('');

    // Tasting flight reservation state
    const [flightForm, setFlightForm] = useState({
        flightId: 'espresso-trio',
        date: '2027-01-09',
        time: '11:00 AM',
        guests: '2',
        name: '',
        email: '',
    });
    const [flightError, setFlightError] = useState('');
    const [flightBooking, setFlightBooking] = useState(null);

    // Newsletter state
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [newsletterDone, setNewsletterDone] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 28);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const isOverlayOpen = Boolean(selectedDrink) || trayOpen;
        document.body.classList.toggle('overlay-locked', isOverlayOpen);

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedDrink(null);
                setTrayOpen(false);
                setMobileNavOpen(false);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.classList.remove('overlay-locked');
        };
    }, [selectedDrink, trayOpen]);

    useEffect(() => {
        if (!toastMessage) return undefined;
        const timer = setTimeout(() => setToastMessage(''), 2600);
        return () => clearTimeout(timer);
    }, [toastMessage]);

    const filteredMenu = useMemo(() => {
        if (activeCategory === 'All') return MENU_ITEMS;
        return MENU_ITEMS.filter((item) => item.category === activeCategory);
    }, [activeCategory]);

    const matchedDrink = useMemo(() => {
        let bestItem = MENU_ITEMS[0];
        let bestScore = -1;

        MENU_ITEMS.forEach((item) => {
            let score = 0;
            if (item.matchProfile.temperature === matchChoices.temperature) score += 3;
            if (item.matchProfile.intensity === matchChoices.intensity) score += 2;
            if (item.matchProfile.vibe === matchChoices.vibe) score += 2;
            if (score > bestScore) {
                bestScore = score;
                bestItem = item;
            }
        });

        return { item: bestItem, score: bestScore };
    }, [matchChoices]);

    const customTotal = useMemo(() => {
        if (!selectedDrink) return 0;
        const sizeDelta = SIZES.find((s) => s.id === customSize)?.delta || 0;
        const milkDelta = MILKS.find((m) => m.id === customMilk)?.delta || 0;
        const shotDelta = SHOTS.find((s) => s.id === customShots)?.delta || 0;
        const extrasDelta = customExtras.reduce((sum, id) => {
            const found = EXTRAS.find((extra) => extra.id === id);
            return sum + (found ? found.price : 0);
        }, 0);

        return selectedDrink.price + sizeDelta + milkDelta + shotDelta + extrasDelta;
    }, [selectedDrink, customSize, customMilk, customShots, customExtras]);

    const trayCount = useMemo(
        () => trayItems.reduce((sum, entry) => sum + entry.qty, 0),
        [trayItems]
    );

    const traySubtotal = useMemo(
        () => trayItems.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0),
        [trayItems]
    );

    const trayTax = traySubtotal * 0.08;
    const trayGrandTotal = traySubtotal + trayTax;

    function openCustomizer(drink) {
        setSelectedDrink(drink);
        setCustomSize('12oz');
        setCustomMilk(drink.id === 'crema-noir' || drink.id === 'commuter-kraft-brew' ? 'none' : 'whole');
        setCustomShots(drink.category === 'Matcha & House' ? 1 : 2);
        setCustomSweetness(drink.id === 'dark-shave-mocha' ? 'Balanced (50%)' : 'Light (25%)');
        setCustomExtras([]);
        setCustomNote('');
    }

    function toggleExtra(extraId) {
        setCustomExtras((prev) =>
            prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
        );
    }

    function quickAddToTray(drink) {
        const lineKey = `${drink.id}|12oz|house|2|Light (25%)|none`;
        setTrayItems((prev) => {
            const existing = prev.find((item) => item.lineKey === lineKey);
            if (existing) {
                return prev.map((item) =>
                    item.lineKey === lineKey ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [
                ...prev,
                {
                    lineKey,
                    drinkId: drink.id,
                    name: drink.name,
                    image: drink.image,
                    isCutout: drink.isCutout,
                    accent: drink.accent,
                    summary: '12 oz • House Spec',
                    note: '',
                    unitPrice: drink.price,
                    qty: 1,
                },
            ];
        });
        setOrderTicket(null);
        setToastMessage(`Added ${drink.name} to your tray`);
    }

    function addCustomizedToTray(event) {
        event.preventDefault();
        if (!selectedDrink) return;

        const milkLabel = MILKS.find((m) => m.id === customMilk)?.label || 'Whole Milk';
        const extraLabels = customExtras
            .map((id) => EXTRAS.find((e) => e.id === id)?.label)
            .filter(Boolean);

        const lineKey = [
            selectedDrink.id,
            customSize,
            customMilk,
            customShots,
            customSweetness,
            extraLabels.sort().join(','),
            customNote.trim(),
        ].join('|');

        const summaryParts = [
            customSize,
            milkLabel,
            `${customShots} shot${customShots > 1 ? 's' : ''}`,
            customSweetness,
        ];
        if (extraLabels.length > 0) {
            summaryParts.push(`+ ${extraLabels.join(', ')}`);
        }

        setTrayItems((prev) => {
            const existing = prev.find((item) => item.lineKey === lineKey);
            if (existing) {
                return prev.map((item) =>
                    item.lineKey === lineKey ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [
                ...prev,
                {
                    lineKey,
                    drinkId: selectedDrink.id,
                    name: selectedDrink.name,
                    image: selectedDrink.image,
                    isCutout: selectedDrink.isCutout,
                    accent: selectedDrink.accent,
                    summary: summaryParts.join(' • '),
                    note: customNote.trim(),
                    unitPrice: customTotal,
                    qty: 1,
                },
            ];
        });

        setOrderTicket(null);
        setToastMessage(`Customized ${selectedDrink.name} added`);
        setSelectedDrink(null);
        setTrayOpen(true);
    }

    function updateItemQty(lineKey, delta) {
        setTrayItems((prev) =>
            prev
                .map((item) =>
                    item.lineKey === lineKey ? { ...item, qty: item.qty + delta } : item
                )
                .filter((item) => item.qty > 0)
        );
    }

    function removeTrayItem(lineKey) {
        setTrayItems((prev) => prev.filter((item) => item.lineKey !== lineKey));
    }

    function handleCheckout(event) {
        event.preventDefault();
        if (trayItems.length === 0) {
            setTrayError('Add at least one cup before submitting your ticket.');
            return;
        }
        if (!pickupName.trim()) {
            setTrayError('Tell our barista which name to write on the cup.');
            return;
        }

        const ticketCode = `#KF-${Math.floor(100 + Math.random() * 899)}`;
        setTrayError('');
        setOrderTicket({
            code: ticketCode,
            name: pickupName.trim(),
            window: pickupWindow,
            itemCount: trayCount,
            total: trayGrandTotal,
            placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        });
        setTrayItems([]);
        setPickupName('');
    }

    function handleFlightSubmit(event) {
        event.preventDefault();
        if (!flightForm.name.trim() || !flightForm.email.trim()) {
            setFlightError('Please enter both your name and email to hold a table.');
            return;
        }
        if (!flightForm.email.includes('@')) {
            setFlightError('Please enter a valid email address.');
            return;
        }

        const selectedFlight = FLIGHT_OPTIONS.find((f) => f.id === flightForm.flightId);
        setFlightError('');
        setFlightBooking({
            ref: `FL-${Math.floor(1000 + Math.random() * 8999)}`,
            flightName: selectedFlight ? selectedFlight.name : 'Tasting Flight',
            date: flightForm.date,
            time: flightForm.time,
            guests: flightForm.guests,
            name: flightForm.name.trim(),
            email: flightForm.email.trim(),
        });
    }

    function handleNewsletter(event) {
        event.preventDefault();
        if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
        setNewsletterDone(true);
        setNewsletterEmail('');
    }

    function scrollToSection(sectionId) {
        setMobileNavOpen(false);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    return (
        <div className="koffi-shell">
            {/* Sticky Navigation */}
            <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
                <div className="header-inner">
                    <a
                        href="#top"
                        className="brand-mark"
                        onClick={(e) => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    >
                        <span className="brand-dot" aria-hidden="true" />
                        <span className="brand-word">Kofffi</span>
                        <span className="brand-sub">ROASTERY</span>
                    </a>

                    <nav className={`nav-links ${mobileNavOpen ? 'is-open' : ''}`} aria-label="Main navigation">
                        <button type="button" className="nav-link" onClick={() => scrollToSection('matchmaker')}>
                            Find Your Pour
                        </button>
                        <button type="button" className="nav-link" onClick={() => scrollToSection('story')}>
                            Two Cups
                        </button>
                        <button type="button" className="nav-link" onClick={() => scrollToSection('menu')}>
                            Menu
                        </button>
                        <button type="button" className="nav-link" onClick={() => scrollToSection('flights')}>
                            Flights
                        </button>
                    </nav>

                    <div className="header-actions">
                        <button
                            type="button"
                            className="tray-trigger"
                            onClick={() => setTrayOpen(true)}
                            aria-label={`Open order tray with ${trayCount} items`}
                        >
                            <span className="tray-trigger-text">Order Tray</span>
                            <span className={`tray-badge ${trayCount > 0 ? 'has-items' : ''}`}>{trayCount}</span>
                        </button>
                        <button
                            type="button"
                            className="mobile-toggle"
                            onClick={() => setMobileNavOpen((prev) => !prev)}
                            aria-label="Toggle navigation menu"
                        >
                            {mobileNavOpen ? '✕' : '☰'}
                        </button>
                    </div>
                </div>
            </header>

            <main id="top">
                <Hero
                    drinks={[MENU_ITEMS[2], MENU_ITEMS[0], MENU_ITEMS[3]]}
                    onOpen={openCustomizer}
                    onJump={scrollToSection}
                />
                {/* Interactive "Find Your Pour" Matchmaker */}
                <section id="matchmaker" className="matchmaker-section">
                    <div className="section-container">
                        <div className="section-head">
                            <p className="eyebrow">Interactive Bar Guide</p>
                            <h2 className="section-title">Find your pour in three clicks</h2>
                            <p className="section-subtitle">
                                Not sure where to start? Pick the mood of your morning and our digital head barista
                                will dial in your match.
                            </p>
                        </div>

                        <div className="matchmaker-grid">
                            <div className="match-controls">
                                {MATCH_STEPS.map((step) => (
                                    <div className="match-step-group" key={step.key}>
                                        <span className="match-step-tag">{step.label}</span>
                                        <h3 className="match-step-prompt">{step.prompt}</h3>
                                        <div className="match-options">
                                            {step.options.map((opt) => {
                                                const isActive = matchChoices[step.key] === opt.value;
                                                return (
                                                    <button
                                                        key={opt.value}
                                                        type="button"
                                                        className={`match-option-btn ${isActive ? 'is-selected' : ''}`}
                                                        onClick={() =>
                                                            setMatchChoices((prev) => ({
                                                                ...prev,
                                                                [step.key]: opt.value,
                                                            }))
                                                        }
                                                    >
                                                        <span className="match-option-title">{opt.title}</span>
                                                        <span className="match-option-desc">{opt.desc}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="match-result-wrap">
                                <div className="splash-backdrop">
                                    <CoffeeMedia
                                        src={`${IMAGE_BASE}/takeaway.webp`}
                                        alt="Splash of espresso crema with roasted whole coffee beans"
                                        fallbackTitle="House Roast"
                                        isCutout
                                        className="match-splash-media"
                                    />
                                </div>

                                <div className={`match-result-card ${matchedDrink.item.accent}`}>
                                    <div className="match-result-header">
                                        <span className="match-badge">
                                            {matchedDrink.score >= 7 ? 'Perfect Match' : 'Barista Pick'}
                                        </span>
                                        <span className="match-price">{formatPrice(matchedDrink.item.price)}</span>
                                    </div>

                                    <div className="match-result-body">
                                        <CoffeeMedia
                                            src={matchedDrink.item.image}
                                            alt={matchedDrink.item.name}
                                            fallbackTitle={matchedDrink.item.name}
                                            isCutout={matchedDrink.item.isCutout}
                                            className="match-drink-thumb"
                                        />
                                        <div className="match-drink-info">
                                            <span className="match-drink-origin">{matchedDrink.item.origin}</span>
                                            <h3 className="match-drink-name">{matchedDrink.item.name}</h3>
                                            <p className="match-drink-notes">{matchedDrink.item.notes}</p>
                                            <div className="roast-meter" aria-label={`Roast level ${matchedDrink.item.roast} of 5`}>
                                                <span className="roast-label">Roast</span>
                                                <span className="roast-dots">
                                                    {[1, 2, 3, 4, 5].map((dot) => (
                                                        <span
                                                            key={dot}
                                                            className={`roast-dot ${dot <= matchedDrink.item.roast ? 'is-filled' : ''}`}
                                                        />
                                                    ))}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="match-result-actions">
                                        <button
                                            type="button"
                                            className="btn btn-primary btn-full"
                                            onClick={() => openCustomizer(matchedDrink.item)}
                                        >
                                            Customize & Add to Tray
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Olive "Two Cups, One Table" Dual Story */}
                <section id="story" className="olive-story-section">
                    <div className="section-container story-grid">
                        <div className="story-photos">
                            <div className="story-photo-primary">
                                <CoffeeMedia
                                    src={`${IMAGE_BASE}/cafe-cups.webp`}
                                    alt="Two rosetta lattes glowing in morning sunlight on an olive patio table"
                                    fallbackTitle="Garden Honey Lattes"
                                    className="story-img-tall"
                                />
                                <span className="photo-caption">08:40 AM — Olive Patio Table</span>
                            </div>
                            <div className="story-photo-secondary">
                                <CoffeeMedia
                                    src={`${IMAGE_BASE}/sunny-lattes.webp`}
                                    alt="Overhead pair of frothy cappuccinos dusted with dark cocoa"
                                    fallbackTitle="Smoked Cocoa Cortados"
                                    className="story-img-square"
                                />
                                <span className="photo-caption">03:15 PM — Cocoa Cortado Ritual</span>
                            </div>
                        </div>

                        <div className="story-copy">
                            <p className="eyebrow eyebrow-light">Our Philosophy</p>
                            <h2 className="story-title">Two cups, one table. Zero rush.</h2>
                            <p className="story-text">
                                Koffi started with a simple rule: coffee deserves a ceramic rim and a conversation.
                                We roast micro-lots every Tuesday in small drum batches, rest them until the crema
                                sings, and dial every grinder by morning humidity.
                            </p>
                            <p className="story-text">
                                Whether you pull up a sunlit garden chair for honey rosettas or share dark cocoa
                                cortados across a glass table, our bar is built around slowing the clock by twenty
                                minutes.
                            </p>

                            <div className="story-highlights">
                                <div className="story-stat">
                                    <span className="story-stat-num">100%</span>
                                    <span className="story-stat-label">Traceable farm-direct lots</span>
                                </div>
                                <div className="story-stat">
                                    <span className="story-stat-num">48 hrs</span>
                                    <span className="story-stat-label">Roast-to-hopper freshness</span>
                                </div>
                                <div className="story-stat">
                                    <span className="story-stat-num">Zero</span>
                                    <span className="story-stat-label">Artificial syrups on bar</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="btn btn-cream"
                                onClick={() => scrollToSection('flights')}
                            >
                                Book a Tasting Flight
                            </button>
                        </div>
                    </div>
                </section>

                {/* Filterable Menu */}
                <section id="menu" className="menu-section">
                    <div className="section-container">
                        <div className="menu-header-row">
                            <div>
                                <p className="eyebrow">The Daily Pour List</p>
                                <h2 className="section-title">Crafted on bar</h2>
                            </div>

                            <div className="filter-pills" role="tablist" aria-label="Filter menu categories">
                                {CATEGORIES.map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        role="tab"
                                        aria-selected={activeCategory === category}
                                        className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                                        onClick={() => setActiveCategory(category)}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="menu-grid">
                            {filteredMenu.map((item) => (
                                <article className={`menu-card ${item.accent}`} key={item.id}>
                                    <div className="menu-card-media-wrap">
                                        <CoffeeMedia
                                            src={item.image}
                                            alt={item.name}
                                            fallbackTitle={item.name}
                                            isCutout={item.isCutout}
                                            className="menu-card-media"
                                            onClick={() => openCustomizer(item)}
                                        />
                                        <span className="menu-card-tag">{item.tag}</span>
                                    </div>

                                    <div className="menu-card-body">
                                        <div className="menu-card-top">
                                            <span className="menu-card-origin">{item.origin}</span>
                                            <span className="menu-card-price">{formatPrice(item.price)}</span>
                                        </div>

                                        <h3 className="menu-card-title">{item.name}</h3>
                                        <p className="menu-card-desc">{item.description}</p>

                                        <div className="menu-card-notes">{item.notes}</div>

                                        <div className="menu-card-meta">
                                            <div className="roast-meter" aria-label={`Roast level ${item.roast} of 5`}>
                                                <span className="roast-label">Intensity</span>
                                                <span className="roast-dots">
                                                    {[1, 2, 3, 4, 5].map((dot) => (
                                                        <span
                                                            key={dot}
                                                            className={`roast-dot ${dot <= item.roast ? 'is-filled' : ''}`}
                                                        />
                                                    ))}
                                                </span>
                                            </div>
                                            <span className="menu-temp-chip">{item.temp}</span>
                                        </div>

                                        <div className="menu-card-actions">
                                            <button
                                                type="button"
                                                className="btn btn-outline-card"
                                                onClick={() => openCustomizer(item)}
                                            >
                                                Customize
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-quick-add"
                                                onClick={() => quickAddToTray(item)}
                                            >
                                                + Quick Add
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Ceramic Slate-Teal Takeaway Banner */}
                <section className="takeaway-section">
                    <div className="section-container takeaway-card">
                        <div className="takeaway-copy">
                            <p className="eyebrow eyebrow-light">Koffi To Go</p>
                            <h2 className="takeaway-title">Skip the line, keep the ritual.</h2>
                            <p className="takeaway-text">
                                Order ahead in our tray drawer and your insulated kraft cup waits warmed and labeled
                                on the pickup shelf—never lukewarm, never buried in a crowd.
                            </p>
                            <div className="takeaway-perks">
                                <span className="perk-pill">Compostable kraft sleeves</span>
                                <span className="perk-pill">Fresh crema seal lids</span>
                                <span className="perk-pill">Ready in 10–15 min</span>
                            </div>
                            <div className="takeaway-actions">
                                <button
                                    type="button"
                                    className="btn btn-cream"
                                    onClick={() => quickAddToTray(MENU_ITEMS[8])}
                                >
                                    Grab Morning Batch ({formatPrice(MENU_ITEMS[8].price)})
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-ghost-light"
                                    onClick={() => setTrayOpen(true)}
                                >
                                    Open Order Tray ({trayCount})
                                </button>
                            </div>
                        </div>

                        <div className="takeaway-visual">
                            <CoffeeMedia
                                src={`${IMAGE_BASE}/two-cups.webp`}
                                alt="Kraft takeaway coffee cup surrounded by roasted coffee beans on dark marble"
                                fallbackTitle="Kraft Takeaway Cup"
                                className="takeaway-media"
                            />
                        </div>
                    </div>
                </section>

                {/* Tasting Flight Reservation Form */}
                <section id="flights" className="flights-section">
                    <div className="section-container flights-grid">
                        <div className="flights-info">
                            <p className="eyebrow">Weekend Tasting Bar</p>
                            <h2 className="section-title">Reserve a guided tasting flight</h2>
                            <p className="section-subtitle">
                                Sit counter-side with our roasters and explore three curated pours side by side,
                                complete with tasting cards and single-origin bean notes.
                            </p>

                            <div className="flight-cards-stack">
                                {FLIGHT_OPTIONS.map((flight) => {
                                    const active = flightForm.flightId === flight.id;
                                    return (
                                        <button
                                            type="button"
                                            key={flight.id}
                                            className={`flight-select-card ${active ? 'is-selected' : ''}`}
                                            onClick={() =>
                                                setFlightForm((prev) => ({ ...prev, flightId: flight.id }))
                                            }
                                        >
                                            <div className="flight-card-head">
                                                <span className="flight-card-name">{flight.name}</span>
                                                <span className="flight-card-price">{flight.price}</span>
                                            </div>
                                            <span className="flight-card-meta">{flight.duration}</span>
                                            <p className="flight-card-detail">{flight.detail}</p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flights-form-panel">
                            {flightBooking ? (
                                <div className="confirmation-card">
                                    <span className="confirm-chip">Table Held</span>
                                    <h3 className="confirm-title">See you at the bar, {flightBooking.name}.</h3>
                                    <p className="confirm-sub">
                                        A tasting confirmation has been drafted for <strong>{flightBooking.email}</strong>.
                                    </p>
                                    <div className="confirm-ticket">
                                        <div className="confirm-row">
                                            <span>Reference</span>
                                            <span className="mono-value">{flightBooking.ref}</span>
                                        </div>
                                        <div className="confirm-row">
                                            <span>Flight</span>
                                            <span>{flightBooking.flightName}</span>
                                        </div>
                                        <div className="confirm-row">
                                            <span>When</span>
                                            <span>
                                                {flightBooking.date} • {flightBooking.time}
                                            </span>
                                        </div>
                                        <div className="confirm-row">
                                            <span>Party Size</span>
                                            <span>{flightBooking.guests} guests</span>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        className="btn btn-primary btn-full"
                                        onClick={() => setFlightBooking(null)}
                                    >
                                        Book Another Seat
                                    </button>
                                </div>
                            ) : (
                                <form className="flight-form" onSubmit={handleFlightSubmit} noValidate>
                                    <h3 className="form-heading">Hold your seats</h3>

                                    <div className="form-row-two">
                                        <label className="field-group">
                                            <span className="field-label">Preferred Date</span>
                                            <input
                                                type="date"
                                                className="field-input"
                                                value={flightForm.date}
                                                onChange={(e) =>
                                                    setFlightForm((prev) => ({ ...prev, date: e.target.value }))
                                                }
                                            />
                                        </label>
                                        <label className="field-group">
                                            <span className="field-label">Guests</span>
                                            <select
                                                className="field-input"
                                                value={flightForm.guests}
                                                onChange={(e) =>
                                                    setFlightForm((prev) => ({ ...prev, guests: e.target.value }))
                                                }
                                            >
                                                <option value="1">1 Guest</option>
                                                <option value="2">2 Guests</option>
                                                <option value="3">3 Guests</option>
                                                <option value="4">4 Guests</option>
                                                <option value="6">6 Guests (Private Bar)</option>
                                            </select>
                                        </label>
                                    </div>

                                    <div className="field-group">
                                        <span className="field-label">Seating Window</span>
                                        <div className="slot-grid">
                                            {TIME_SLOTS.map((slot) => (
                                                <button
                                                    key={slot}
                                                    type="button"
                                                    className={`slot-btn ${flightForm.time === slot ? 'is-selected' : ''}`}
                                                    onClick={() =>
                                                        setFlightForm((prev) => ({ ...prev, time: slot }))
                                                    }
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <label className="field-group">
                                        <span className="field-label">Full Name</span>
                                        <input
                                            type="text"
                                            className="field-input"
                                            placeholder="e.g. Amara Okafor"
                                            value={flightForm.name}
                                            onChange={(e) =>
                                                setFlightForm((prev) => ({ ...prev, name: e.target.value }))
                                            }
                                        />
                                    </label>

                                    <label className="field-group">
                                        <span className="field-label">Email Address</span>
                                        <input
                                            type="email"
                                            className="field-input"
                                            placeholder="you@example.com"
                                            value={flightForm.email}
                                            onChange={(e) =>
                                                setFlightForm((prev) => ({ ...prev, email: e.target.value }))
                                            }
                                        />
                                    </label>

                                    {flightError && <p className="form-error">{flightError}</p>}

                                    <button type="submit" className="btn btn-primary btn-full">
                                        Confirm Tasting Reservation
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </section>
            </main>

            {/* Espresso Footer */}
            <footer className="site-footer">
                <div className="section-container footer-grid">
                    <div className="footer-brand-col">
                        <div className="footer-logo">
                            <span className="brand-dot" aria-hidden="true" />
                            <span>Koffi</span>
                        </div>
                        <p className="footer-blurb">
                            Independent espresso house & slow-roast bar. Pouring ceramic flat whites, iced matcha
                            clouds, and small-batch filter brews daily.
                        </p>
                        <div className="footer-socials">
                            <a href="#top" className="social-pill">Instagram</a>
                            <a href="#top" className="social-pill">Spotify Bar Mix</a>
                            <a href="#top" className="social-pill">Journal</a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Hours</h4>
                        <p className="footer-line">Mon – Fri: 06:30 AM – 07:00 PM</p>
                        <p className="footer-line">Saturday: 07:30 AM – 08:30 PM</p>
                        <p className="footer-line">Sunday: 08:00 AM – 06:00 PM</p>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Roastery</h4>
                        <p className="footer-line">14 Alder Lane, Courtyard Studio</p>
                        <p className="footer-line">hello@koffiroastery.example</p>
                        <p className="footer-line">Batch Roasting Every Tuesday</p>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Morning Dispatch</h4>
                        <p className="footer-line">New micro-lots and weekend flight drops.</p>
                        {newsletterDone ? (
                            <p className="newsletter-success">You&apos;re on the roast list.</p>
                        ) : (
                            <form className="newsletter-form" onSubmit={handleNewsletter}>
                                <input
                                    type="email"
                                    className="newsletter-input"
                                    placeholder="your@email.com"
                                    value={newsletterEmail}
                                    onChange={(e) => setNewsletterEmail(e.target.value)}
                                    aria-label="Email for newsletter"
                                />
                                <button type="submit" className="newsletter-btn">
                                    Join
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                <div className="footer-watermark" aria-hidden="true">
                    KOFFI
                </div>

                <div className="section-container footer-bottom">
                    <span>© 2026 Koffi Roastery. Freshly roasted in small batches.</span>
                    <span>Pure JSX + Vanilla CSS</span>
                </div>
            </footer>

            {/* Drink Customizer Modal */}
            {selectedDrink && (
                <div
                    className="modal-backdrop"
                    onClick={() => setSelectedDrink(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Customize ${selectedDrink.name}`}
                >
                    <div className={`custom-modal ${selectedDrink.accent}`} onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            className="modal-close-btn"
                            onClick={() => setSelectedDrink(null)}
                            aria-label="Close customizer"
                        >
                            ✕
                        </button>

                        <div className="modal-layout">
                            <div className="modal-visual-col">
                                <CoffeeMedia
                                    src={selectedDrink.image}
                                    alt={selectedDrink.name}
                                    fallbackTitle={selectedDrink.name}
                                    isCutout={selectedDrink.isCutout}
                                    className="modal-drink-media"
                                />
                                <div className="modal-drink-meta">
                                    <span className="modal-origin">{selectedDrink.origin}</span>
                                    <h2 className="modal-title">{selectedDrink.name}</h2>
                                    <p className="modal-desc">{selectedDrink.description}</p>
                                </div>
                            </div>

                            <form className="modal-form-col" onSubmit={addCustomizedToTray}>
                                <div className="option-block">
                                    <span className="option-label">Cup Size</span>
                                    <div className="chip-grid-3">
                                        {SIZES.map((size) => (
                                            <button
                                                type="button"
                                                key={size.id}
                                                className={`choice-chip ${customSize === size.id ? 'is-selected' : ''}`}
                                                onClick={() => setCustomSize(size.id)}
                                            >
                                                <strong>{size.label}</strong>
                                                <span>{size.delta > 0 ? `+${formatPrice(size.delta)}` : size.note}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="option-block">
                                    <span className="option-label">Milk Base</span>
                                    <div className="chip-grid-2">
                                        {MILKS.map((milk) => (
                                            <button
                                                type="button"
                                                key={milk.id}
                                                className={`choice-chip ${customMilk === milk.id ? 'is-selected' : ''}`}
                                                onClick={() => setCustomMilk(milk.id)}
                                            >
                                                <strong>{milk.label}</strong>
                                                <span>{milk.delta > 0 ? `+${formatPrice(milk.delta)}` : 'Included'}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="option-block">
                                    <span className="option-label">Espresso Strength</span>
                                    <div className="chip-grid-3">
                                        {SHOTS.map((shot) => (
                                            <button
                                                type="button"
                                                key={shot.id}
                                                className={`choice-chip ${customShots === shot.id ? 'is-selected' : ''}`}
                                                onClick={() => setCustomShots(shot.id)}
                                            >
                                                <strong>{shot.label}</strong>
                                                <span>{shot.delta > 0 ? `+${formatPrice(shot.delta)}` : 'House'}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="option-block">
                                    <span className="option-label">Sweetness</span>
                                    <div className="chip-grid-2">
                                        {SWEETNESS_LEVELS.map((level) => (
                                            <button
                                                type="button"
                                                key={level}
                                                className={`choice-chip compact ${customSweetness === level ? 'is-selected' : ''}`}
                                                onClick={() => setCustomSweetness(level)}
                                            >
                                                <strong>{level}</strong>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="option-block">
                                    <span className="option-label">Finishes & Toppings</span>
                                    <div className="chip-grid-2">
                                        {EXTRAS.map((extra) => {
                                            const active = customExtras.includes(extra.id);
                                            return (
                                                <button
                                                    type="button"
                                                    key={extra.id}
                                                    className={`choice-chip ${active ? 'is-selected' : ''}`}
                                                    onClick={() => toggleExtra(extra.id)}
                                                >
                                                    <strong>{extra.label}</strong>
                                                    <span>+{formatPrice(extra.price)}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <label className="option-block">
                                    <span className="option-label">Barista Note (Optional)</span>
                                    <input
                                        type="text"
                                        className="field-input"
                                        placeholder="Extra hot, light foam, ceramic cup..."
                                        value={customNote}
                                        onChange={(e) => setCustomNote(e.target.value)}
                                    />
                                </label>

                                <button type="submit" className="btn btn-primary btn-full modal-submit-btn">
                                    <span>Add to Order Tray</span>
                                    <span className="mono-value">{formatPrice(customTotal)}</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Slide-out Order Tray Drawer */}
            {trayOpen && (
                <div
                    className="drawer-backdrop"
                    onClick={() => setTrayOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Order tray"
                >
                    <aside className="tray-drawer" onClick={(e) => e.stopPropagation()}>
                        <div className="drawer-header">
                            <div>
                                <h2 className="drawer-title">Your Koffi Tray</h2>
                                <p className="drawer-sub">
                                    {trayCount} {trayCount === 1 ? 'cup' : 'cups'} ready to dial in
                                </p>
                            </div>
                            <button
                                type="button"
                                className="modal-close-btn static-close"
                                onClick={() => setTrayOpen(false)}
                                aria-label="Close order tray"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="drawer-body">
                            {orderTicket ? (
                                <div className="ticket-card">
                                    <span className="ticket-stamp">Barista Ticket Issued</span>
                                    <div className="ticket-code">{orderTicket.code}</div>
                                    <p className="ticket-name">Order for {orderTicket.name}</p>
                                    <div className="ticket-rows">
                                        <div className="ticket-row">
                                            <span>Placed</span>
                                            <span>{orderTicket.placedAt}</span>
                                        </div>
                                        <div className="ticket-row">
                                            <span>Pickup</span>
                                            <span>{orderTicket.window}</span>
                                        </div>
                                        <div className="ticket-row">
                                            <span>Cups</span>
                                            <span>{orderTicket.itemCount}</span>
                                        </div>
                                        <div className="ticket-row ticket-total">
                                            <span>Total Paid</span>
                                            <span className="mono-value">{formatPrice(orderTicket.total)}</span>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        className="btn btn-primary btn-full"
                                        onClick={() => {
                                            setOrderTicket(null);
                                            setTrayOpen(false);
                                            scrollToSection('menu');
                                        }}
                                    >
                                        Start Another Order
                                    </button>
                                </div>
                            ) : trayItems.length === 0 ? (
                                <div className="tray-empty">
                                    <div className="tray-empty-icon">☕</div>
                                    <h3>Your tray is empty</h3>
                                    <p>Pick a signature pour or customize your morning cup to get a live ticket.</p>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={() => {
                                            setTrayOpen(false);
                                            scrollToSection('menu');
                                        }}
                                    >
                                        Browse Menu
                                    </button>
                                </div>
                            ) : (
                                <div className="tray-list">
                                    {trayItems.map((entry) => (
                                        <div className={`tray-item ${entry.accent}`} key={entry.lineKey}>
                                            <CoffeeMedia
                                                src={entry.image}
                                                alt={entry.name}
                                                fallbackTitle={entry.name}
                                                isCutout={entry.isCutout}
                                                className="tray-thumb"
                                            />
                                            <div className="tray-item-info">
                                                <div className="tray-item-head">
                                                    <h4>{entry.name}</h4>
                                                    <span className="mono-value">
                                                        {formatPrice(entry.unitPrice * entry.qty)}
                                                    </span>
                                                </div>
                                                <p className="tray-item-spec">{entry.summary}</p>
                                                {entry.note && <p className="tray-item-note">Note: {entry.note}</p>}
                                                <div className="tray-item-controls">
                                                    <div className="qty-stepper">
                                                        <button
                                                            type="button"
                                                            onClick={() => updateItemQty(entry.lineKey, -1)}
                                                            aria-label="Decrease quantity"
                                                        >
                                                            −
                                                        </button>
                                                        <span>{entry.qty}</span>
                                                        <button
                                                            type="button"
                                                            onClick={() => updateItemQty(entry.lineKey, 1)}
                                                            aria-label="Increase quantity"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="remove-link"
                                                        onClick={() => removeTrayItem(entry.lineKey)}
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {!orderTicket && trayItems.length > 0 && (
                            <form className="drawer-footer" onSubmit={handleCheckout}>
                                <div className="pickup-fields">
                                    <input
                                        type="text"
                                        className="field-input"
                                        placeholder="Name for your cup"
                                        value={pickupName}
                                        onChange={(e) => setPickupName(e.target.value)}
                                    />
                                    <select
                                        className="field-input"
                                        value={pickupWindow}
                                        onChange={(e) => setPickupWindow(e.target.value)}
                                    >
                                        <option value="ASAP (10–15 min)">ASAP (10–15 min)</option>
                                        <option value="In 30 minutes">In 30 minutes</option>
                                        <option value="In 1 hour">In 1 hour</option>
                                    </select>
                                </div>

                                {trayError && <p className="form-error">{trayError}</p>}

                                <div className="totals-box">
                                    <div className="total-line">
                                        <span>Subtotal</span>
                                        <span className="mono-value">{formatPrice(traySubtotal)}</span>
                                    </div>
                                    <div className="total-line">
                                        <span>Tax (8%)</span>
                                        <span className="mono-value">{formatPrice(trayTax)}</span>
                                    </div>
                                    <div className="total-line is-grand">
                                        <span>Total</span>
                                        <span className="mono-value">{formatPrice(trayGrandTotal)}</span>
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary btn-full">
                                    Send to Barista →
                                </button>
                            </form>
                        )}
                    </aside>
                </div>
            )}

            {/* Subtle Toast Confirmation */}
            {toastMessage && (
                <div className="toast-notice" role="status" aria-live="polite">
                    <span className="toast-dot" aria-hidden="true" />
                    {toastMessage}
                </div>
            )}
        </div>
    );
}