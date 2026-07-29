const API_BASE = 'http://localhost:5000/api/homepage/public';

// ========================================
// LOAD HERO
// ========================================

async function loadHero(){

    try{

        const res = await fetch(`${API_BASE}/hero`);
        const slides = await res.json();

        const container =
            document.getElementById('heroSlider');

        if(!container) return;

        container.innerHTML = slides.map(slide => `

            <div class="item"
                 style="background-image:url('http://localhost:5000${slide.image}')">

                <div class="container">

                    <div class="row">

                        <div class="col-lg-8">

                            <div class="header-text">

                                <h6>${slide.subtitle || ''}</h6>

                                <h2>${slide.title || ''}</h2>

                                <p>${slide.description || ''}</p>

                                <div class="buttons">

                                    ${slide.button1_text
                                        ? `<a href="${slide.button1_url || '#'}"
                                              class="btn btn-success me-2">
                                              ${slide.button1_text}
                                           </a>`
                                        : ''}

                                    ${slide.button2_text
                                        ? `<a href="${slide.button2_url || '#'}"
                                              class="btn btn-outline-light">
                                              ${slide.button2_text}
                                           </a>`
                                        : ''}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        `).join('');

    }

    catch(err){

        console.error('Hero error', err);

    }

}

// ========================================
// LOAD ABOUT
// ========================================

async function loadAbout(){

    try{

        const res = await fetch(`${API_BASE}/about`);
        const about = await res.json();

        const section =
            document.getElementById('aboutSection');

        if(!section) return;

        section.innerHTML = `

        <div class="container py-5">

            <div class="row align-items-center">

                <div class="col-lg-6">

                    <img src="http://localhost:5000${about.image || ''}"
                         class="img-fluid rounded">

                </div>

                <div class="col-lg-6">

                    <h6 class="text-success">${about.subtitle || ''}</h6>

                    <h2>${about.heading || ''}</h2>

                    <p>${about.description || ''}</p>

                    <div class="mb-3">

                        <strong>${about.experience_years || '0'}+ Years Experience</strong>

                    </div>

                    ${about.button_text
                        ? `<a href="${about.button_url || '#'}"
                              class="btn btn-success">
                              ${about.button_text}
                           </a>`
                        : ''}

                </div>

            </div>

        </div>`;

    }

    catch(err){

        console.error('About error', err);

    }

}

// ========================================
// LOAD COUNTERS
// ========================================

async function loadCounters(){

    try{

        const res = await fetch(`${API_BASE}/counters`);
        const counters = await res.json();

        const section =
            document.getElementById('countersSection');

        if(!section) return;

        section.innerHTML = `

        <div class="container py-5">

            <div class="row text-center">

                ${counters.map(counter => `

                    <div class="col-md-3 mb-4">

                        <i class="${counter.icon} fa-2x text-success mb-2"></i>

                        <h2>${counter.number}</h2>

                        <p>${counter.title}</p>

                    </div>

                `).join('')}

            </div>

        </div>`;

    }

    catch(err){

        console.error('Counters error', err);

    }

}

// ========================================
// LOAD WHY CHOOSE US
// ========================================

async function loadWhy(){

    try{

        const res = await fetch(`${API_BASE}/why`);
        const items = await res.json();

        const section =
            document.getElementById('whySection');

        if(!section) return;

        section.innerHTML = `

        <div class="container py-5">

            <div class="text-center mb-5">

                <h2>Why Choose Us</h2>

            </div>

            <div class="row">

                ${items.map(item => `

                    <div class="col-lg-4 mb-4">

                        <div class="card h-100 shadow-sm border-0">

                            ${item.image
                                ? `<img src="http://localhost:5000${item.image}"
                                       class="card-img-top">`
                                : ''}

                            <div class="card-body text-center">

                                <i class="${item.icon} fa-2x text-success mb-3"></i>

                                <h5>${item.title}</h5>

                                <p>${item.description}</p>

                            </div>

                        </div>

                    </div>

                `).join('')}

            </div>

        </div>`;

    }

    catch(err){

        console.error('Why error', err);

    }

}

// ========================================
// LOAD PARTNERS
// ========================================

async function loadPartners(){

    try{

        const res = await fetch(`${API_BASE}/partners`);
        const partners = await res.json();

        const section =
            document.getElementById('partnersSection');

        if(!section) return;

        section.innerHTML = `

        <div class="container py-5 text-center">

            <h2 class="mb-5">Our Partners</h2>

            <div class="row justify-content-center align-items-center">

                ${partners.map(partner => `

                    <div class="col-6 col-md-3 mb-4">

                        ${partner.website
                            ? `<a href="${partner.website}" target="_blank">`
                            : ''}

                        <img src="http://localhost:5000${partner.logo}"
                             class="img-fluid"
                             alt="${partner.name}">

                        ${partner.website ? '</a>' : ''}

                    </div>

                `).join('')}

            </div>

        </div>`;

    }

    catch(err){

        console.error('Partners error', err);

    }

}

// ========================================
// INIT
// ========================================

document.addEventListener('DOMContentLoaded', () => {

    loadHero();
    loadAbout();
    loadCounters();
    loadWhy();
    loadPartners();

});