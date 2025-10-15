// Services Data (Expanded with details, reviews, and images)
const services = [
    {
        name: "House Wiring",
        explanation: "Complete house wiring involves running cables through studs and joists to outlets, switches, and fixtures, following local codes for protection and safety. We use appropriate wire gauges for amperage, install plastic boxes for cost-efficiency, and connect circuits to the main panel with breakers for overload protection. This ensures reliable power distribution, prevents hazards like shocks or fires, and supports modern appliances.",
        review: "Excellent work! The team was professional, explained everything clearly, and my home now has safe, efficient wiring. Highly recommend—prevented costly mistakes.",
        image: "https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=500"
    },
    {
        name: "House Inverter Installation",
        explanation: "We install inverters to convert DC from batteries or solar to AC for home use, including wiring to panels and testing for reliable backup power. Placed in ventilated areas near the main panel to minimize losses, with surge protection and integration for seamless operation during outages.",
        review: "Quick and efficient install—my home stayed powered during blackouts. Great value and peace of mind!",
        image: "https://images.unsplash.com/photo-1509391366365-8b3629e607b3?w=500"
    },
    {
        name: "House Fan Installation & Service",
        explanation: "Professional mounting of ceiling or exhaust fans in optimal locations for airflow, with secure wiring and balancing to reduce noise and vibration. Includes maintenance checks for motors and blades to ensure energy-efficient cooling and longevity.",
        review: "Fans installed perfectly—quiet, effective cooling, and lowered my energy bills. Outstanding service!",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500"
    },
    {
        name: "House Water Motor Installation & Service",
        explanation: "Expert fitting of pump motors for consistent water supply, including plumbing connections, electrical wiring, and pressure testing. We handle repairs for leaks or failures, ensuring safe, efficient operation in homes or apartments.",
        review: "Fixed my water issues fast—reliable flow now, and the team was knowledgeable and clean. Top-notch!",
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7e87?w=500"
    },
    {
        name: "House Solar System Installation & Service",
        explanation: "Eco-friendly setup of panels, inverters, batteries, and wiring for energy savings, with grid-tie options and maintenance for optimal performance. Includes site assessment for maximum sunlight exposure and compliance with safety standards.",
        review: "Solar install transformed my bills—efficient, professional, and exceeded expectations. Highly satisfied!",
        image: "https://images.unsplash.com/photo-1509391366365-8b3629e607b3?w=500"
    },
    {
        name: "House Sound System & DJ Speaker Service",
        explanation: "Custom installation of audio systems, speakers, and wiring for immersive home entertainment, including DJ setups with amplifiers and soundproofing. We ensure balanced sound distribution and integration with smart home controls.",
        review: "Crystal-clear sound after install—perfect for parties. Team was courteous and setup was flawless!",
        image: "https://images.unsplash.com/photo-1613339484363-488f8e8c8a46?w=500"
    },
    {
        name: "House Dish Signal, TV & Set-Top Box Service",
        explanation: "Alignment of DTH dishes for optimal signal, TV wiring, and set-top box troubleshooting for seamless HD viewing. Includes cable management and testing for interference-free entertainment.",
        review: "Fixed my signal issues quickly—now perfect TV everywhere. Friendly and efficient service!",
        image: "https://images.unsplash.com/photo-1545134969-67d1f3f299b9?w=500"
    },
    {
        name: "All House Electrical Works & Repairs",
        explanation: "Full restorations from outlets to panels, including diagnostics, rewiring, and upgrades for safety and efficiency. We adhere to codes to prevent hazards and ensure long-term reliability.",
        review: "Comprehensive repairs—home feels safer and modern. Trusted experts with great explanations!",
        image: "https://images.unsplash.com/photo-1581091226826-8b6fa9a2e9d5?w=500"
    },
    {
        name: "Car Engine Repair",
        explanation: "Comprehensive diagnostics and overhauls, fixing issues like gaskets or timing belts to restore smooth power. Includes fluid checks and testing for optimal performance and fuel efficiency.",
        review: "Engine runs like new—affordable, quick, and reliable. Couldn't be happier!",
        image: "https://images.unsplash.com/photo-1502877338535-766e3a6052d0?w=500"
    },
    {
        name: "Car Painting",
        explanation: "High-quality body refinishing with prep, priming, and clear coats for a flawless finish, protecting against rust and UV damage while customizing colors.",
        review: "Perfect paint job—looks showroom fresh. Professional and durable results!",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500"
    },
    {
        name: "Car Music System Installation",
        explanation: "Premium audio upgrades with speakers, head units, and amps for immersive sound, including wiring and noise reduction for clear playback.",
        review: "Sound system transformed my drives—excellent install and quality. Highly recommend!",
        image: "https://images.unsplash.com/photo-1520554039-8b6a18d8d0e9?w=500"
    },
    {
        name: "Car Lighting Modification",
        explanation: "Custom LED/headlight upgrades for better visibility and style, with proper aiming and wiring to meet safety standards without glare.",
        review: "Lights improved night driving—modern look and brighter. Great upgrade!",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500"
    },
    {
        name: "Car Gear Box Repair",
        explanation: "Transmission servicing to fix shifts, including fluid changes and part replacements for smooth operation and extended lifespan.",
        review: "Gearbox fixed seamlessly—drives better than ever. Honest and efficient!",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500"
    },
    {
        name: "Car/Bike Headlight Installation & Service",
        explanation: "Fitting new headlights with wiring for brightness and safety, including alignment to avoid blinding others.",
        review: "Headlights installed perfectly—safer rides. Quick and expert service!",
        image: "https://images.unsplash.com/photo-1502877338535-766e3a6052d0?w=500"
    },
    {
        name: "Vehicle Wiring",
        explanation: "Electrical fixes for shorts or installs, ensuring reliable connections for lights, audio, and systems without overloads.",
        review: "Wiring issues resolved—vehicle runs smoothly now. Professional team!",
        image: "https://images.unsplash.com/photo-1581091226826-8b6fa9a2e9d5?w=500"
    },
    {
        name: "All Vehicle Restore, Service & Modification",
        explanation: "Full overhauls for cars/bikes, including mechanical, body, and custom mods to restore or enhance performance while maintaining originality.",
        review: "Vehicle restored beautifully—looks and drives amazing. Exceeded expectations!",
        image: "https://images.unsplash.com/photo-1509391366365-8b3629e607b3?w=500"
    }
];

// Ratings & Reviews
const ratings = [4.5, 4.8, 4.9, 5.0];
function getRandomRating() {
    return ratings[Math.floor(Math.random() * ratings.length)];
}

function getReview(service) {
    return service.review;
}

// Login Page Logic
if (document.getElementById('loginForm')) {
    const loginForm = document.getElementById('loginForm');
    const googleLogin = document.getElementById('googleLogin');
    const guestLogin = document.getElementById('guestLogin');

    function handleLogin() {
        localStorage.setItem('loggedIn', 'true');
        window.location.href = 'services.html';
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
    });

    googleLogin.addEventListener('click', handleLogin);
    guestLogin.addEventListener('click', handleLogin);
}

// Services Page Logic
if (document.getElementById('serviceList')) {
    const serviceList = document.getElementById('serviceList');
    const searchBar = document.getElementById('searchBar');

    function renderServices(filteredServices = services) {
        serviceList.innerHTML = '';
        filteredServices.forEach(service => {
            const item = document.createElement('div');
            item.classList.add('service-item');
            item.innerHTML = `
                <img src="${service.image}" alt="${service.name}" style="width:100%; height:150px; object-fit:cover; border-radius:5px;">
                <h3>${service.name}</h3>
                <p>${service.explanation}</p>
                <p class="rating">★ ${getRandomRating()} - "${getReview(service)}"</p>
                <div class="buttons">
                    <a href="https://wa.me/918310873590?text=Hi PREETHI Team, interested in ${service.name}" class="whatsapp-btn" target="_blank">WhatsApp</a>
                    <a href="mailto:preethimechanicandelectrician@gmail.com?subject=PREETHI Inquiry: ${service.name}&body=Hi, tell me more about ${service.name}..." class="email-btn">Email</a>
                </div>
            `;
            serviceList.appendChild(item);
        });
    }

    renderServices();

    // Search
    searchBar.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = services.filter(s => s.name.toLowerCase().includes(query) || s.explanation.toLowerCase().includes(query));
        renderServices(filtered);
    });

    // Nav Buttons
    document.getElementById('profileBtn').addEventListener('click', () => alert('Profile coming soon!'));
    document.getElementById('settingsBtn').addEventListener('click', () => alert('Settings coming soon!'));
    document.getElementById('homeBtn').addEventListener('click', () => window.location.href = 'index.html');
}