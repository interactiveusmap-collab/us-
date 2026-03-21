// main.js - Optimized SPA Router for Interactive USA Map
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

const appContent = document.getElementById('app-content');
const tooltip = document.getElementById('tooltip');
const statesDropdown = document.getElementById('states-dropdown');
const siteFooter = document.getElementById('site-footer');

function initApp() {
    initFooter();
    initDropdown();
    updateActiveLink();
    setupMobileToggle();
    initMapInteractions();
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

    // Toggle dropdown on mobile click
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
    const currentHref = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === currentHref);
    });
}

function initFooter() {
    if (!siteFooter) return;
    siteFooter.innerHTML = `
        <div class="footer-grid">
            <div class="footer-column">
                <h4>Northeast</h4>
                <div class="footer-region-list">
                    <a href="states/connecticut.html" class="footer-state-link" data-link>CT</a>
                    <a href="states/maine.html" class="footer-state-link" data-link>ME</a>
                    <a href="states/massachusetts.html" class="footer-state-link" data-link>MA</a>
                    <a href="states/newhampshire.html" class="footer-state-link" data-link>NH</a>
                    <a href="states/rhodeisland.html" class="footer-state-link" data-link>RI</a>
                    <a href="states/vermont.html" class="footer-state-link" data-link>VT</a>
                    <a href="states/newjersey.html" class="footer-state-link" data-link>NJ</a>
                    <a href="states/newyork.html" class="footer-state-link" data-link>NY</a>
                    <a href="states/pennsylvania.html" class="footer-state-link" data-link>PA</a>
                </div>
            </div>
            <div class="footer-column">
                <h4>Midwest</h4>
                <div class="footer-region-list">
                    <a href="states/illinois.html" class="footer-state-link" data-link>IL</a>
                    <a href="states/indiana.html" class="footer-state-link" data-link>IN</a>
                    <a href="states/michigan.html" class="footer-state-link" data-link>MI</a>
                    <a href="states/ohio.html" class="footer-state-link" data-link>OH</a>
                    <a href="states/wisconsin.html" class="footer-state-link" data-link>WI</a>
                    <a href="states/iowa.html" class="footer-state-link" data-link>IA</a>
                    <a href="states/kansas.html" class="footer-state-link" data-link>KS</a>
                    <a href="states/minnesota.html" class="footer-state-link" data-link>MN</a>
                    <a href="states/missouri.html" class="footer-state-link" data-link>MO</a>
                    <a href="states/nebraska.html" class="footer-state-link" data-link>NE</a>
                    <a href="states/northdakota.html" class="footer-state-link" data-link>ND</a>
                    <a href="states/southdakota.html" class="footer-state-link" data-link>SD</a>
                </div>
            </div>
            <div class="footer-column">
                <h4>South</h4>
                <div class="footer-region-list">
                    <a href="states/delaware.html" class="footer-state-link" data-link>DE</a>
                    <a href="states/florida.html" class="footer-state-link" data-link>FL</a>
                    <a href="states/georgia.html" class="footer-state-link" data-link>GA</a>
                    <a href="states/maryland.html" class="footer-state-link" data-link>MD</a>
                    <a href="states/northcarolina.html" class="footer-state-link" data-link>NC</a>
                    <a href="states/southcarolina.html" class="footer-state-link" data-link>SC</a>
                    <a href="states/virginia.html" class="footer-state-link" data-link>VA</a>
                    <a href="states/districtofcolumbia.html" class="footer-state-link" data-link>DC</a>
                    <a href="states/westvirginia.html" class="footer-state-link" data-link>WV</a>
                    <a href="states/alabama.html" class="footer-state-link" data-link>AL</a>
                    <a href="states/kentucky.html" class="footer-state-link" data-link>KY</a>
                    <a href="states/mississippi.html" class="footer-state-link" data-link>MS</a>
                    <a href="states/tennessee.html" class="footer-state-link" data-link>TN</a>
                    <a href="states/arkansas.html" class="footer-state-link" data-link>AR</a>
                    <a href="states/louisiana.html" class="footer-state-link" data-link>LA</a>
                    <a href="states/oklahoma.html" class="footer-state-link" data-link>OK</a>
                    <a href="states/texas.html" class="footer-state-link" data-link>TX</a>
                </div>
            </div>
            <div class="footer-column">
                <h4>West</h4>
                <div class="footer-region-list">
                    <a href="states/arizona.html" class="footer-state-link" data-link>AZ</a>
                    <a href="states/colorado.html" class="footer-state-link" data-link>CO</a>
                    <a href="states/idaho.html" class="footer-state-link" data-link>ID</a>
                    <a href="states/montana.html" class="footer-state-link" data-link>MT</a>
                    <a href="states/nevada.html" class="footer-state-link" data-link>NV</a>
                    <a href="states/newmexico.html" class="footer-state-link" data-link>NM</a>
                    <a href="states/utah.html" class="footer-state-link" data-link>UT</a>
                    <a href="states/wyoming.html" class="footer-state-link" data-link>WY</a>
                    <a href="states/alaska.html" class="footer-state-link" data-link>AK</a>
                    <a href="states/california.html" class="footer-state-link" data-link>CA</a>
                    <a href="states/hawaii.html" class="footer-state-link" data-link>HI</a>
                    <a href="states/oregon.html" class="footer-state-link" data-link>OR</a>
                    <a href="states/washington.html" class="footer-state-link" data-link>WA</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Interactive USA Map | <a href="privacy_policy.html" data-link>Privacy Policy</a> | <a href="contact.html" data-link>Contact</a> | <a href="about.html" data-link>About</a></p>
        </div>
    `;
}

function initDropdown() {
    if (!statesDropdown) return;
    statesDropdown.innerHTML = '';
    Object.keys(stateData).sort((a,b) => stateData[a].name.localeCompare(stateData[b].name)).forEach(id => {
        const item = stateData[id];
        const a = document.createElement('a');
        let href = 'states/' + item.url;
        if (window.location.pathname.includes('/states/')) href = item.url;
        
        a.href = href;
        a.className = 'dropdown-item';
        a.setAttribute('data-link', '');
        a.textContent = item.name;
        statesDropdown.appendChild(a);
    });
}

async function route(url) {
    if (!appContent) return;
    if (tooltip) tooltip.style.opacity = 0; // Prevent ghost tooltips

    
    let logicalPath = url.split('/').pop() || 'index.html';
    const inSubfolder = window.location.pathname.includes('/states/');
    let fetchPath = logicalPath;
    
    if (url.includes('states/') || (inSubfolder && logicalPath.endsWith('.html') && logicalPath !== 'index.html' && logicalPath !== 'about.html' && logicalPath !== 'contact.html' && logicalPath !== 'privacy_policy.html' && logicalPath !== 'us_regions.html')) {
        fetchPath = (inSubfolder ? './' : 'states/') + logicalPath;
    } else {
        fetchPath = (inSubfolder ? '../' : './') + logicalPath;
    }

    try {
        const response = await fetch(fetchPath);
        if (!response.ok) throw new Error(`Failed to load ${fetchPath}`);
        const html = await response.text();
        
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const wrapper = document.createElement('div');
        wrapper.innerHTML = doc.body.innerHTML;
        wrapper.querySelectorAll('script, nav, .top-nav, footer, .site-footer').forEach(el => el.remove());
        
        const newMain = doc.querySelector('main') || wrapper;
        
        const configScript = doc.querySelector('#state-data');
        if (configScript) eval(configScript.textContent); 
        else if (logicalPath === 'index.html') window.stateConfig = { timezone: "America/New_York", weatherQuery: "Washington,DC,US" };

        appContent.classList.remove('page-anim-enter');
        void appContent.offsetWidth; 
        appContent.innerHTML = newMain.innerHTML;
        appContent.classList.add('page-anim-enter');

        initPageLogic();
        initMapInteractions();
        updateActiveLink();
        window.scrollTo(0,0);
        
        const toggle = document.getElementById('mobile-toggle');
        const nav = document.getElementById('nav-links');
        if (nav) nav.classList.remove('active');
        if (toggle) toggle.classList.remove('active');



        // Fix neighbor links
        document.querySelectorAll('.tag-state').forEach(link => {
            if (!link.hasAttribute('data-link')) {
                link.setAttribute('data-link', '');
                let h = link.getAttribute('href');
                if (!h.includes('states/')) link.setAttribute('href', 'states/' + h);
            }
        });

    } catch (e) {
        console.error(e);
        appContent.innerHTML = `<div class="hero"><div class="hero-content"><h1>Error</h1><p>Failed to load page.</p><a href="index.html" data-link>Back Home</a></div></div>`;
    }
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

    const isStateFolder = window.location.pathname.includes('/states/');
    const pathPrefix = isStateFolder ? '../' : './';

    fetch(pathPrefix + 'svg map/map_svg_optimized_v4.svg')
        .then(r => r.text())
        .then(svgText => {
            container.innerHTML = svgText;
            const states = container.querySelectorAll('path, polygon');
            
            states.forEach(state => {
                const item = stateData[state.id];
                const fullName = item ? item.name : state.id.replace('US-', '').replace(/-/g, ' ');

                state.addEventListener('mouseenter', () => {
                    tooltip.textContent = fullName;

                    tooltip.style.opacity = 1;
                    gsap.to(state, { fill: '#0ea5e9', transform: 'translateY(-2px) scale(1.02)', duration: 0.2 });
                });
                
                state.addEventListener('mousemove', (e) => {
                    tooltip.style.left = (e.clientX + 15) + 'px';
                    tooltip.style.top = (e.clientY + 15) + 'px';
                });
                
                state.addEventListener('mouseleave', () => {
                    tooltip.style.opacity = 0;
                    gsap.to(state, { fill: '', transform: 'translateY(0) scale(1)', duration: 0.2 });
                });

                state.addEventListener('click', () => {
                    if (!item) return;
                    tooltip.style.opacity = 0; // Instant hide on click
                    const targetUrl = 'states/' + item.url;

                    let displayUrl = (window.location.pathname.includes('/states/')) ? item.url : targetUrl;
                    history.pushState(null, '', displayUrl);
                    route(displayUrl);
                });
            });
        })
        .catch(err => console.error('Error loading map:', err));
}

document.body.addEventListener('click', e => {
    const link = e.target.closest('[data-link]');
    if (link) {
        e.preventDefault();
        let href = link.getAttribute('href');
        if (href.startsWith('./')) href = href.substring(2);
        window.history.pushState(null, null, '/' + href);
        route('/' + href);
    }
});

window.onpopstate = () => route(window.location.pathname);
initApp();
route(window.location.pathname);
