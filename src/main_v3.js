// main_v3.js - Vibe Coding Friendly Native Multi-Page Engine
const stateData = {
    "US-AL": { name: "Alabama", url: "alabama.html" },
    "US-AK": { name: "Alaska", url: "alaska.html" },
    "US-AZ": { name: "Arizona", url: "arizona.html" },
    "US-AR": { name: "Arkansas", url: "arkansas.html" },
    "US-CA": { name: "California", url: "california.html" },
    "US-CO": { name: "Colorado", url: "colorado.html" },
    "US-CT": { name: "Connecticut", url: "connecticut.html" },
    "US-DE": { name: "Delaware", url: "delaware.html" },
    "US-FL": { name: "Florida", url: "florida.html" },
    "US-GA": { name: "Georgia", url: "georgia.html" },
    "US-HI": { name: "Hawaii", url: "hawaii.html" },
    "US-ID": { name: "Idaho", url: "idaho.html" },
    "US-IL": { name: "Illinois", url: "illinois.html" },
    "US-IN": { name: "Indiana", url: "indiana.html" },
    "US-IA": { name: "Iowa", url: "iowa.html" },
    "US-KS": { name: "Kansas", url: "kansas.html" },
    "US-KY": { name: "Kentucky", url: "kentucky.html" },
    "US-LA": { name: "Louisiana", url: "louisiana.html" },
    "US-ME": { name: "Maine", url: "maine.html" },
    "US-MD": { name: "Maryland", url: "maryland.html" },
    "US-MA": { name: "Massachusetts", url: "massachusetts.html" },
    "US-MI": { name: "Michigan", url: "michigan.html" },
    "US-MN": { name: "Minnesota", url: "minnesota.html" },
    "US-MS": { name: "Mississippi", url: "mississippi.html" },
    "US-MO": { name: "Missouri", url: "missouri.html" },
    "US-MT": { name: "Montana", url: "montana.html" },
    "US-NE": { name: "Nebraska", url: "nebraska.html" },
    "US-NV": { name: "Nevada", url: "nevada.html" },
    "US-NH": { name: "New Hampshire", url: "newhampshire.html" },
    "US-NJ": { name: "New Jersey", url: "newjersey.html" },
    "US-NM": { name: "New Mexico", url: "newmexico.html" },
    "US-NY": { name: "New York", url: "newyork.html" },
    "US-NC": { name: "North Carolina", url: "northcarolina.html" },
    "US-ND": { name: "North Dakota", url: "northdakota.html" },
    "US-OH": { name: "Ohio", url: "ohio.html" },
    "US-OK": { name: "Oklahoma", url: "oklahoma.html" },
    "US-OR": { name: "Oregon", url: "oregon.html" },
    "US-PA": { name: "Pennsylvania", url: "pennsylvania.html" },
    "US-RI": { name: "Rhode Island", url: "rhodeisland.html" },
    "US-SC": { name: "South Carolina", url: "southcarolina.html" },
    "US-SD": { name: "South Dakota", url: "southdakota.html" },
    "US-TN": { name: "Tennessee", url: "tennessee.html" },
    "US-TX": { name: "Texas", url: "texas.html" },
    "US-UT": { name: "Utah", url: "utah.html" },
    "US-VT": { name: "Vermont", url: "vermont.html" },
    "US-VA": { name: "Virginia", url: "virginia.html" },
    "US-WA": { name: "Washington", url: "washington.html" },
    "US-WV": { name: "West Virginia", url: "westvirginia.html" },
    "US-WI": { name: "Wisconsin", url: "wisconsin.html" },
    "US-WY": { name: "Wyoming", url: "wyoming.html" },
    "US-DC": { name: "Washington D.C.", url: "districtofcolumbia.html" }
};

let appContent;
const tooltip = document.getElementById('tooltip');

function initApp() {
    ensureAppShell();
    initNavbar();
    initFooter();
    initDropdown();
    updateActiveLink();
    setupMobileToggle();
    initMapInteractions();
    initPageLogic();
}

/**
 * Ensures the page has the base wrapper structures.
 */
function ensureAppShell() {
    appContent = document.getElementById('app-content');
    
    // If loading a "raw" state page directly, wrap the content so CSS grids align
    if (!appContent) {
        appContent = document.createElement('div');
        appContent.id = 'app-content';
        
        // Move all current body children (except scripts/nav) into appContent
        const children = Array.from(document.body.childNodes);
        children.forEach(child => {
            if (child.tagName !== 'SCRIPT' && child.tagName !== 'NAV' && !child.classList?.contains('top-nav')) {
                appContent.appendChild(child);
            }
        });
        document.body.appendChild(appContent);
    }

    let footer = document.getElementById('site-footer');
    if (!footer) {
        footer = document.createElement('footer');
        footer.id = 'site-footer';
        footer.className = 'site-footer';
        document.body.appendChild(footer);
    }
}

function initNavbar() {
    const existingNav = document.querySelector('.top-nav');
    if (existingNav) {
        existingNav.setAttribute('data-ready', 'true');
        return;
    }
    
    const isStates = window.location.pathname.includes('/states/');
    const root = isStates ? '../' : './';

    const nav = document.createElement('nav');
    nav.className = 'top-nav';
    nav.innerHTML = `
        <div class="nav-container">
            <a href="${root}index.html" class="nav-brand" data-native-link>
                <img src="${root}favicon.svg" alt="USA Logo" class="nav-logo">
                <span>Interactive USA Map</span>
            </a>
            
            <button class="mobile-toggle" id="mobile-toggle" aria-label="Toggle menu">
                <span></span>
                <span></span>
                <span></span>
            </button>

            <div class="nav-links" id="nav-links">
                <a href="${root}index.html" class="nav-link" data-native-link>Home</a>
                <div class="nav-item has-dropdown">
                    <button class="nav-link dropdown-toggle" id="states-toggle">States <span class="arrow">▾</span></button>
                    <div class="dropdown-menu" id="states-dropdown">
                        <!-- Populated by JS -->
                    </div>
                </div>
                <a href="${root}us_regions.html" class="nav-link" data-native-link>Regions</a>
                <a href="${root}about.html" class="nav-link" data-native-link>About</a>
            </div>
        </div>
    `;
    
    nav.setAttribute('data-ready', 'true');
    document.body.prepend(nav);
}

function setupMobileToggle() {
    const toggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('nav-links');
    if (toggle && nav) {
        toggle.onclick = () => {
            nav.classList.toggle('active');
            toggle.classList.toggle('active');
        };
    }
    const statesToggle = document.getElementById('states-toggle');
    if (statesToggle) {
        statesToggle.onclick = (e) => {
            if (window.innerWidth < 768) {
                e.preventDefault();
                statesToggle.parentElement.classList.toggle('mobile-open');
            }
        };
    }
}

function updateActiveLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const hrefRaw = link.getAttribute('href');
        if (!hrefRaw) return; // Prevent crashing on dropdown button
        const href = hrefRaw.split('/').pop();
        link.classList.toggle('active', href === currentPath);
    });
}

function initFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    
    // Check if we already injected HTML inside it to avoid redundancy
    if (footer.innerHTML.includes('footer-grid')) return;

    footer.innerHTML = `
        <div class="footer-grid">
            <div class="footer-column">
                <h4>Northeast</h4>
                <div class="footer-region-list">
                    <a href="states/connecticut.html" class="footer-state-link">CT</a>
                    <a href="states/maine.html" class="footer-state-link">ME</a>
                    <a href="states/massachusetts.html" class="footer-state-link">MA</a>
                    <a href="states/newhampshire.html" class="footer-state-link">NH</a>
                    <a href="states/rhodeisland.html" class="footer-state-link">RI</a>
                    <a href="states/vermont.html" class="footer-state-link">VT</a>
                    <a href="states/newjersey.html" class="footer-state-link">NJ</a>
                    <a href="states/newyork.html" class="footer-state-link">NY</a>
                    <a href="states/pennsylvania.html" class="footer-state-link">PA</a>
                </div>
            </div>
            <div class="footer-column">
                <h4>Midwest</h4>
                <div class="footer-region-list">
                    <a href="states/illinois.html" class="footer-state-link">IL</a>
                    <a href="states/indiana.html" class="footer-state-link">IN</a>
                    <a href="states/michigan.html" class="footer-state-link">MI</a>
                    <a href="states/ohio.html" class="footer-state-link">OH</a>
                    <a href="states/wisconsin.html" class="footer-state-link">WI</a>
                    <a href="states/iowa.html" class="footer-state-link">IA</a>
                    <a href="states/kansas.html" class="footer-state-link">KS</a>
                    <a href="states/minnesota.html" class="footer-state-link">MN</a>
                    <a href="states/missouri.html" class="footer-state-link">MO</a>
                    <a href="states/nebraska.html" class="footer-state-link">NE</a>
                    <a href="states/northdakota.html" class="footer-state-link">ND</a>
                    <a href="states/southdakota.html" class="footer-state-link">SD</a>
                </div>
            </div>
            <div class="footer-column">
                <h4>South</h4>
                <div class="footer-region-list">
                    <a href="states/delaware.html" class="footer-state-link">DE</a>
                    <a href="states/florida.html" class="footer-state-link">FL</a>
                    <a href="states/georgia.html" class="footer-state-link">GA</a>
                    <a href="states/maryland.html" class="footer-state-link">MD</a>
                    <a href="states/northcarolina.html" class="footer-state-link">NC</a>
                    <a href="states/southcarolina.html" class="footer-state-link">SC</a>
                    <a href="states/virginia.html" class="footer-state-link">VA</a>
                    <a href="states/districtofcolumbia.html" class="footer-state-link">DC</a>
                    <a href="states/westvirginia.html" class="footer-state-link">WV</a>
                    <a href="states/alabama.html" class="footer-state-link">AL</a>
                    <a href="states/kentucky.html" class="footer-state-link">KY</a>
                    <a href="states/mississippi.html" class="footer-state-link">MS</a>
                    <a href="states/tennessee.html" class="footer-state-link">TN</a>
                    <a href="states/arkansas.html" class="footer-state-link">AR</a>
                    <a href="states/louisiana.html" class="footer-state-link">LA</a>
                    <a href="states/oklahoma.html" class="footer-state-link">OK</a>
                    <a href="states/texas.html" class="footer-state-link">TX</a>
                </div>
            </div>
            <div class="footer-column">
                <h4>West</h4>
                <div class="footer-region-list">
                    <a href="states/arizona.html" class="footer-state-link">AZ</a>
                    <a href="states/colorado.html" class="footer-state-link">CO</a>
                    <a href="states/idaho.html" class="footer-state-link">ID</a>
                    <a href="states/montana.html" class="footer-state-link">MT</a>
                    <a href="states/nevada.html" class="footer-state-link">NV</a>
                    <a href="states/newmexico.html" class="footer-state-link">NM</a>
                    <a href="states/utah.html" class="footer-state-link">UT</a>
                    <a href="states/wyoming.html" class="footer-state-link">WY</a>
                    <a href="states/alaska.html" class="footer-state-link">AK</a>
                    <a href="states/california.html" class="footer-state-link">CA</a>
                    <a href="states/hawaii.html" class="footer-state-link">HI</a>
                    <a href="states/oregon.html" class="footer-state-link">OR</a>
                    <a href="states/washington.html" class="footer-state-link">WA</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Interactive USA Map | <a href="privacy_policy.html">Privacy Policy</a> | <a href="contact.html">Contact</a> | <a href="about.html">About</a></p>
        </div>
    `;
}

function initDropdown() {
    const statesDropdown = document.getElementById('states-dropdown');
    if (!statesDropdown) return;
    statesDropdown.innerHTML = '';
    Object.keys(stateData).sort((a,b) => stateData[a].name.localeCompare(stateData[b].name)).forEach(id => {
        const item = stateData[id];
        const a = document.createElement('a');
        let href = 'states/' + item.url;
        if (window.location.pathname.includes('/states/')) href = item.url;
        a.href = href;
        a.className = 'dropdown-item';
        a.textContent = item.name;
        statesDropdown.appendChild(a);
    });
}

function initPageLogic() {
    if (window.timeInterval) clearInterval(window.timeInterval);
    const config = window.stateConfig;
    if (!config) return;

    const timeDisplay = document.getElementById('time-display');
    if (timeDisplay && config.timezone) {
        const update = () => {
            timeDisplay.textContent = new Date().toLocaleTimeString("en-US", {
                timeZone: config.timezone, hour: '2-digit', minute: '2-digit'
            });
        };
        update();
        window.timeInterval = setInterval(update, 1000);
    }

    const weatherDisplay = document.getElementById('weather-display');
    if (weatherDisplay && config.weatherQuery) {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${config.weatherQuery}&appid=254ae4d7c6554c83c77aef623440e825&units=imperial`)
            .then(r => r.json())
            .then(data => {
                const icon = data.weather[0].icon;
                weatherDisplay.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}.png" style="width:24px;"> ${Math.round(data.main.temp)}°F`;
            }).catch(() => weatherDisplay.textContent = '--°F');
    }

    if (window.Chart && config.charts) {
        Object.keys(config.charts).forEach(id => {
            const el = document.getElementById(id);
            if (el) setTimeout(() => new Chart(el, config.charts[id]), 200);
        });
    }
}

function initMapInteractions() {
    const container = document.getElementById('svg-map-container');
    if (!container) return;

    // Use embedded mapSvgContent avoiding JS Fetch (which gets blocked entirely by local vibe coding rules)
    if (window.mapSvgContent) {
        container.innerHTML = window.mapSvgContent;
        attachMapListeners(container);
    }
}

function attachMapListeners(container) {
    const svg = container.querySelector('svg');
    if (!svg) return;

    const handleEnter = (e) => {
        const state = e.target.closest('path, polygon');
        if (!state) return;

        const item = stateData[state.id];
        const fullName = item ? item.name : state.id.replace('US-', '').replace(/-/g, ' ');

        if (tooltip) {
            tooltip.textContent = fullName;
            tooltip.style.opacity = 1;
        }

        if (state.nextSibling) {
            state.parentNode.appendChild(state);
        }

        gsap.to(state, { fill: '#0ea5e9', stroke: '#ffffff', strokeWidth: 1.5, duration: 0.2, overwrite: true });
    };

    const handleMove = (e) => {
        if (tooltip) {
            tooltip.style.left = (e.clientX + 15) + 'px';
            tooltip.style.top = (e.clientY + 15) + 'px';
        }
    };

    const handleLeave = (e) => {
        const state = e.target.closest('path, polygon');
        if (!state) return;
        if (tooltip) tooltip.style.opacity = 0;
        gsap.to(state, { fill: '', stroke: '#64748b', strokeWidth: 0.5, duration: 0.2, overwrite: true });
    };

    const handleClick = (e) => {
        const state = e.target.closest('path, polygon');
        const item = state && stateData[state.id];
        if (!item) return;

        if (tooltip) tooltip.style.opacity = 0;
        
        const isStateFolder = window.location.pathname.includes('/states/');
        const targetUrl = (isStateFolder ? '' : 'states/') + item.url;
        
        // Native Navigation powers vibe-coding local setups safely
        window.location.href = targetUrl;
    };

    svg.addEventListener('mouseover', handleEnter);
    svg.addEventListener('mousemove', handleMove);
    svg.addEventListener('mouseout', handleLeave);
    svg.addEventListener('click', handleClick);
}

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});
