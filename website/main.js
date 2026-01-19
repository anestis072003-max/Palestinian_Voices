/* --- TRANSLATIONS (Static UI) --- */
const translations = {
    en: {
        site_title: "Voices of Palestine",
        nav_home: "Home", nav_events: "Latest Events", nav_facts: "Facts & Numbers", nav_map: "Map", nav_donate: "Donate",
        hero_title: "Gaza Under Siege", hero_sub: "Every life matters. Every story deserves to be heard.",
        hero_title_hope: "Hope Rises", hero_sub_hope: "Together, we can make a difference.",
        tag_news: "📰 News & Updates", section_events: "Latest Events",
        section_voices: "Voices from Palestine", voices_sub: "Real stories from real people.",
        section_stats: "The Human Cost", stats_sub: "Statistics represent real human lives.",
        cat_casualties: "Human Casualties", stat_casualties: "Casualties", stat_children: "Children", stat_women: "Women", stat_missing: "Missing",
        cat_access: "Humanitarian Access", stat_water: "Water Unsafe", stat_food: "Food Insecure", stat_health: "No Healthcare", stat_trucks: "Aid Trucks Needed",
        section_map: "Gaza & The Region", loc_gaza: "Gaza Strip", loc_gaza_pop: "Population: ~2.3 million", status_critical: "Status: Critical",
        loc_rafah: "Rafah Area", loc_rafah_desc: "Southern Border", status_overcrowded: "Status: Overcrowded",
        loc_khan: "Khan Younis", loc_khan_desc: "Central District", status_conflict: "Status: Conflict Zone",
        donate_title: "Make a Difference", donate_sub: "Your support brings hope to those who need it most", donate_title_hope: "Thank You",
        donate_symbolic: "Symbolic Donation", label_name: "Your Name", label_email: "Email Address", label_amount: "Donation Amount", btn_complete: "Complete Donation",
        orgs_title: "Verified Organizations", impact_text: "Every contribution matters.",
        success_title: "Thank You", success_sub: "With your help, hope grows.",
        ticker_1: "🇺🇳 UN agencies report critical humanitarian needs in Gaza",
        ticker_2: "🏥 Medical supplies reach northern Gaza hospitals (WHO)",
        ticker_3: "🚚 Aid organizations scale up operations in response to crisis"
    },
    el: {
        site_title: "Φωνές της Παλαιστίνης",
        nav_home: "Αρχική", nav_events: "Τελευταία Νέα", nav_facts: "Γεγονότα & Αριθμοί", nav_map: "Χάρτης", nav_donate: "Δωρεά",
        hero_title: "Η Γάζα υπό Πολιορκία", hero_sub: "Κάθε ζωή μετράει. Κάθε ιστορία αξίζει να ακουστεί.",
        hero_title_hope: "Η Ελπίδα Ανατέλλει", hero_sub_hope: "Μαζί, μπορούμε να κάνουμε τη διαφορά.",
        tag_news: "📰 Ειδήσεις & Ενημερώσεις", section_events: "Τελευταία Γεγονότα",
        section_voices: "Φωνές από την Παλαιστίνη", voices_sub: "Πραγματικές ιστορίες από πραγματικούς ανθρώπους.",
        section_stats: "Το Ανθρώπινο Κόστος", stats_sub: "Οι αριθμοί αντιπροσωπεύουν ανθρώπινες ζωές.",
        cat_casualties: "Ανθρώπινες Απώλειες", stat_casualties: "Θύματα", stat_children: "Παιδιά", stat_women: "Γυναίκες", stat_missing: "Αγνοούμενοι",
        cat_access: "Ανθρωπιστική Πρόσβαση", stat_water: "Μη Ασφαλές Νερό", stat_food: "Επισιτιστική Ανασφάλεια", stat_health: "Χωρίς Περίθαλψη", stat_trucks: "Φορτηγά Βοήθειας",
        section_map: "Η Γάζα & Η Περιοχή", loc_gaza: "Λωρίδα της Γάζας", loc_gaza_pop: "Πληθυσμός: ~2.3 εκ.", status_critical: "Κατάσταση: Κρίσιμη",
        loc_rafah: "Περιοχή Ράφα", loc_rafah_desc: "Νότια Σύνορα", status_overcrowded: "Κατάσταση: Υπερπληθυσμός",
        loc_khan: "Χαν Γιουνίς", loc_khan_desc: "Κεντρική Περιοχή", status_conflict: "Κατάσταση: Ζώνη Συγκρούσεων",
        donate_title: "Κάντε τη Διαφορά", donate_sub: "Η υποστήριξή σας φέρνει ελπίδα.", donate_title_hope: "Ευχαριστούμε",
        donate_symbolic: "Συμβολική Δωρεά", label_name: "Όνομα", label_email: "Email", label_amount: "Ποσό Δωρεάς", btn_complete: "Ολοκλήρωση Δωρεάς",
        orgs_title: "Πιστοποιημένοι Οργανισμοί", impact_text: "Κάθε συνεισφορά μετράει.",
        success_title: "Ευχαριστούμε", success_sub: "Με τη βοήθειά σας, η ελπίδα μεγαλώνει.",
        ticker_1: "🇺🇳 Ο ΟΗΕ αναφέρει κρίσιμες ανθρωπιστικές ανάγκες στη Γάζα",
        ticker_2: "🏥 Ιατρικές προμήθειες φτάνουν στα νοσοκομεία (ΠΟΥ)",
        ticker_3: "🚚 Οι οργανισμοί βοήθειας αυξάνουν τις επιχειρήσεις"
    }
};

/* --- DYNAMIC DATA WITH EMBEDDED TRANSLATIONS --- */
const eventsData = [
    {
        tag: { en: 'Humanitarian', el: 'Ανθρωπιστικά' }, color: '#8e44ad',
        title: { en: 'Humanitarian Corridors Enable Aid Delivery', el: 'Ανθρωπιστικοί Διάδρομοι για Βοήθεια' },
        desc: { en: 'International organizations coordinate to deliver essential supplies.', el: 'Διεθνείς οργανισμοί συντονίζουν την παράδοση βασικών προμηθειών.' },
        source: 'UN News', date: 'Jan 2026', url: 'https://news.un.org'
    },
    {
        tag: { en: 'Health', el: 'Υγεία' }, color: '#c0392b',
        title: { en: 'Medical Teams Work Around the Clock', el: 'Ιατρικές Ομάδες Εργάζονται Ασταμάτητα' },
        desc: { en: 'Healthcare workers providing care despite severe constraints.', el: 'Οι υγειονομικοί παρέχουν φροντίδα παρά τις σοβαρές ελλείψεις.' },
        source: 'WHO', date: 'Jan 2026', url: 'https://www.who.int'
    },
    {
        tag: { en: 'Aid', el: 'Βοήθεια' }, color: '#2980b9',
        title: { en: 'International Community Increases Funding', el: 'Η Διεθνής Κοινότητα Αυξάνει τη Χρηματοδότηση' },
        desc: { en: 'Nations pledge additional support for emergency relief.', el: 'Τα έθνη δεσμεύονται για πρόσθετη υποστήριξη έκτακτης ανάγκης.' },
        source: 'Reuters', date: 'Jan 2026', url: 'https://www.reuters.com'
    },
    {
        tag: { en: 'Water', el: 'Νερό' }, color: '#27ae60',
        title: { en: 'Water and Sanitation Crisis Deepens', el: 'Βαθαίνει η Κρίση Νερού και Υγιεινής' },
        desc: { en: 'Shortages of clean water affecting thousands.', el: 'Ελλείψεις καθαρού νερού επηρεάζουν χιλιάδες.' },
        source: 'UNICEF', date: 'Jan 2026', url: 'https://www.unicef.org'
    },
    {
        tag: { en: 'Education', el: 'Εκπαίδευση' }, color: '#f39c12',
        title: { en: 'Schools Turned into Shelters', el: 'Τα Σχολεία Μετατράπηκαν σε Καταφύγια' },
        desc: { en: 'Educational facilities now house displaced families.', el: 'Οι εκπαιδευτικές εγκαταστάσεις στεγάζουν πλέον εκτοπισμένες οικογένειες.' },
        source: 'UNRWA', date: 'Jan 2026', url: 'https://www.unrwa.org'
    },
    {
        tag: { en: 'Children', el: 'Παιδιά' }, color: '#e91e63',
        title: { en: 'Psychological Impact on Youth', el: 'Ψυχολογικές Επιπτώσεις στους Νέους' },
        desc: { en: 'Reports on the devastating impact on mental health.', el: 'Αναφορές για τις καταστροφικές επιπτώσεις στην ψυχική υγεία.' },
        source: 'Save the Children', date: 'Jan 2026', url: 'https://www.savethechildren.net'
    }
];

const testimoniesData = [
    {
        text: { en: "We lost everything - our home, our neighborhood. But we haven't lost hope that peace is possible.", el: "Χάσαμε τα πάντα - το σπίτι μας, τη γειτονιά μας. Αλλά δεν χάσαμε την ελπίδα ότι η ειρήνη είναι δυνατή." },
        author: { en: "Fatima A.", el: "Φατίμα Α." },
        role: { en: "Mother of three", el: "Μητέρα τριών παιδιών" }
    },
    {
        text: { en: "The nights are the hardest. But when I see the sunrise, I remind myself that we are still here.", el: "Οι νύχτες είναι οι πιο δύσκολες. Αλλά όταν βλέπω την ανατολή, θυμάμαι ότι είμαστε ακόμα εδώ." },
        author: { en: "Youssef K.", el: "Γιουσέφ Κ." },
        role: { en: "Displaced civilian", el: "Εκτοπισμένος πολίτης" }
    },
    {
        text: { en: "I treat patients on the floor with limited supplies. Their resilience gives me strength.", el: "Θεραπεύω ασθενείς στο πάτωμα με περιορισμένες προμήθειες. Η αντοχή τους μου δίνει δύναμη." },
        author: { en: "Dr. Ahmed", el: "Δρ. Αχμέντ" },
        role: { en: "Surgeon", el: "Χειρουργός" }
    },
    {
        text: { en: "My children ask why this is happening. I tell them we must plant seeds of love even in chaos.", el: "Τα παιδιά μου ρωτούν γιατί συμβαίνει αυτό. Τους λέω ότι πρέπει να φυτέψουμε σπόρους αγάπης ακόμα και στο χάος." },
        author: { en: "Layla M.", el: "Λάιλα Μ." },
        role: { en: "Teacher", el: "Δασκάλα" }
    },
    {
        text: { en: "We share our bread with neighbors. In these times, we are all one family.", el: "Μοιραζόμαστε το ψωμί μας με τους γείτονες. Σε αυτούς τους καιρούς, είμαστε όλοι μια οικογένεια." },
        author: { en: "Samir", el: "Σαμίρ" },
        role: { en: "Bakery owner", el: "Ιδιοκτήτης φούρνου" }
    }
];

let currentLang = 'en';

document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    renderContent();
    initMap();
    initDonation();
    initCounters();
    initCarousel();
});

/* --- LANGUAGE --- */
function initLanguage() {
    const selector = document.getElementById('lang-switch');
    selector.addEventListener('change', (e) => {
        changeLanguage(e.target.value);
    });
}

function changeLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];
    
    // Static Text
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });

    // Inputs
    if (lang === 'el') {
        document.getElementById('input-name').placeholder = "Το όνομά σας";
        document.getElementById('input-email').placeholder = "Το email σας";
    } else {
        document.getElementById('input-name').placeholder = "Name";
        document.getElementById('input-email').placeholder = "Email";
    }

    renderContent(); // Re-render dynamic content
}

/* --- RENDERING --- */
function renderContent() {
    renderEvents();
    renderTicker();
    renderTestimonies();
}

function renderEvents() {
    const grid = document.getElementById('events-grid');
    grid.innerHTML = eventsData.map(ev => `
        <a href="${ev.url}" target="_blank" class="news-link-wrapper">
            <div class="news-card" style="border-left-color: ${ev.color}">
                <div style="margin-bottom:10px;">
                    <span class="tag" style="background:${ev.color}; color:white">${ev.tag[currentLang]}</span>
                </div>
                <h3>${ev.title[currentLang]}</h3>
                <p style="font-size:0.9rem; opacity:0.8; margin-bottom:1rem; flex-grow:1;">${ev.desc[currentLang]}</p>
                <div class="news-footer">
                    ${ev.source} • ${ev.date} <span style="float:right">↗</span>
                </div>
            </div>
        </a>
    `).join('');
}

function renderTicker() {
    const t = translations[currentLang];
    const tickerContainer = document.getElementById('ticker-content');
    tickerContainer.innerHTML = `
        <div class="ticker__item">${t.ticker_1}</div>
        <div class="ticker__item">${t.ticker_2}</div>
        <div class="ticker__item">${t.ticker_3}</div>
    `;
}

/* --- CAROUSEL LOGIC --- */
function renderTestimonies() {
    const track = document.getElementById('voices-track');
    // Keep current index if already initialized, or 0
    track.innerHTML = testimoniesData.map(item => `
        <li class="carousel-slide">
            <p class="quote-text">"${item.text[currentLang]}"</p>
            <div class="quote-author">
                <div class="avatar">${item.author[currentLang].charAt(0)}</div>
                <div>
                    <strong style="display:block">${item.author[currentLang]}</strong>
                    <span style="font-size:0.9rem; opacity:0.7">${item.role[currentLang]}</span>
                </div>
            </div>
        </li>
    `).join('');
}

function initCarousel() {
    const track = document.getElementById('voices-track');
    const nextBtn = document.getElementById('next-slide');
    const prevBtn = document.getElementById('prev-slide');
    let currentIndex = 0;

    function moveToSlide(index) {
        const slides = track.children;
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        currentIndex = index;
        const amountToMove = -100 * currentIndex;
        track.style.transform = `translateX(${amountToMove}%)`;
    }

    nextBtn.addEventListener('click', () => moveToSlide(currentIndex + 1));
    prevBtn.addEventListener('click', () => moveToSlide(currentIndex - 1));
}

/* --- MAP --- */
function initMap() {
    const map = L.map('map').setView([31.4, 34.35], 10);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    const locations = {
        gaza: { coords: [31.5, 34.466], color: '#ff0055' },
        rafah: { coords: [31.296, 34.245], color: '#ff9800' },
        khan: { coords: [31.345, 34.302], color: '#8e24aa' }
    };

    for (const [key, loc] of Object.entries(locations)) {
        const circle = L.circleMarker(loc.coords, {
            color: loc.color, fillColor: loc.color, fillOpacity: 0.8, radius: 8
        }).addTo(map);

        document.querySelector(`.region-card[data-loc="${key}"]`).addEventListener('click', (e) => {
            document.querySelectorAll('.region-card').forEach(c => c.classList.remove('active'));
            e.currentTarget.classList.add('active');
            map.flyTo(loc.coords, 12);
            circle.openPopup();
        });
    }
}

/* --- COUNTERS --- */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const el = e.target;
                const target = +el.getAttribute('data-target');
                let count = 0;
                const inc = Math.ceil(target / 100);
                const timer = setInterval(() => {
                    count += inc;
                    if (count >= target) { count = target; clearInterval(timer); }
                    el.innerText = count.toLocaleString() + "+";
                }, 20);
                observer.unobserve(el);
            }
        });
    });
    counters.forEach(c => observer.observe(c));
}

/* --- DONATION & TRANSITION --- */
function initDonation() {
    const btns = document.querySelectorAll('.amt-btn');
    const customInput = document.getElementById('custom-amt');

    btns.forEach(b => {
        b.addEventListener('click', () => {
            btns.forEach(x => x.classList.remove('active'));
            b.classList.add('active');
            customInput.value = '';
        });
    });

    document.getElementById('donation-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.querySelector('.donate-submit-btn');
        btn.innerText = "Processing...";
        btn.disabled = true;
        setTimeout(() => triggerHopeTransition(), 1000);
    });
}

function triggerHopeTransition() {
    const overlay = document.getElementById('hope-transition');
    const successScreen = document.getElementById('success-screen');
    const t = translations[currentLang];

    overlay.classList.add('active');

    setTimeout(() => {
        document.body.classList.add('hope-theme');
        
        document.getElementById('main-headline').textContent = t.hero_title_hope;
        document.getElementById('sub-headline').textContent = t.hero_sub_hope;
        document.querySelector('.logo-icon').textContent = "💚";
        document.querySelector('.logo-text').style.color = "#1b3c1b";
        document.getElementById('donate-title').textContent = t.donate_title_hope;

        successScreen.classList.remove('hidden');
        void successScreen.offsetWidth;
        successScreen.classList.add('visible');

        setTimeout(() => {
            overlay.style.opacity = '0';
            successScreen.style.opacity = '0';
            overlay.style.pointerEvents = 'none';
            successScreen.style.pointerEvents = 'none';
        }, 3000);

    }, 800);
}