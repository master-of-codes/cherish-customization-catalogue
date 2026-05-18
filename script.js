// --- PWA Service Worker Registration ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then((registration) => {
                console.log('Service Worker registered with scope:', registration.scope);
            })
            .catch((error) => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// --- PWA Installation Logic ---
let deferredPrompt;
const installDialog = document.getElementById('install-dialog');
const installConfirm = document.getElementById('install-confirm');
const installCancel = document.getElementById('install-cancel');

// Listen for beforeinstallprompt event
window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent Chrome 67 and earlier from automatically showing the prompt
    e.preventDefault();
    // Store the event for later use
    deferredPrompt = e;
    // Show our custom dialog
    showInstallDialog();
});

function showInstallDialog() {
    if (installDialog) {
        installDialog.classList.add('active');
    }
}

function hideInstallDialog() {
    if (installDialog) {
        installDialog.classList.remove('active');
    }
}

// Install button click
if (installConfirm) {
    installConfirm.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log('User response to install prompt:', outcome);
            deferredPrompt = null;
        }
        hideInstallDialog();
    });
}

// Cancel button click
if (installCancel) {
    installCancel.addEventListener('click', () => {
        hideInstallDialog();
    });
}

// --- Double-click on footer to show install dialog ---
const footerLogo = document.querySelector('.footer-logo');
if (footerLogo) {
    footerLogo.addEventListener('dblclick', () => {
        showInstallDialog();
    });
}

// --- Product Data ---
// FIRST define imageUrls array
const imageUrls = [
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1512909006721-3d6018887383?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1607344645866-009c320b63e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1520110120835-c96534a4c984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1525268771113-32d9e9021a97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1574345202613-21c60d9f482a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1584444589283-e28c0b5c11bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513884923967-4b182ef167ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1511988617509-2404362be577?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
];

// THEN define products (Gift products)
const products = [
    {
        id: 1,
        title: "Premium Photo Frame",
        category: "Photo Frames",
        price: "₹499",
        description: "Elegant wooden frame to cherish your most beautiful memories forever.",
        images: [imageUrls[5], imageUrls[10]],
        plans: [
            {feature: "A4 Size", price: "₹499"},
            {feature: "A3 Size", price: "₹799"},
            {feature: "Collage Frame (5 Photos)", price: "₹999"}
        ]
    },
    {
        id: 2,
        title: "Explosion Surprise Box",
        category: "Surprise Boxes",
        price: "₹899",
        description: "A handcrafted multi-layered box that explodes with photos and messages.",
        images: [imageUrls[0]],
        plans: [
            {feature: "2 Layers (12 Photos)", price: "₹899"},
            {feature: "3 Layers (24 Photos)", price: "₹1299"},
            {feature: "Hexagon Special (40 Photos)", price: "₹1899"}
        ]
    },
    {
        id: 3,
        title: "Personalized Scrapbook",
        category: "Handmade Keepsakes",
        price: "₹1499",
        description: "A beautiful handmade scrapbook to tell your love story in pictures and words.",
        images: [imageUrls[4], imageUrls[11]],
        plans: [
            {feature: "10 Pages (20 Photos)", price: "₹1499"},
            {feature: "15 Pages (35 Photos)", price: "₹1999"},
            {feature: "20 Pages (50 Photos)", price: "₹2499"}
        ]
    },
    {
        id: 4,
        title: "3D LED Illusion Lamp",
        category: "LED Gifts",
        price: "₹799",
        description: "Customized acrylic LED lamp with names or couple silhouettes.",
        images: [imageUrls[6]],
        plans: [
            {feature: "Single Color", price: "₹799"},
            {feature: "Multicolor with Remote", price: "₹1099"},
            {feature: "Bluetooth Speaker Lamp", price: "₹1499"}
        ]
    },
    {
        id: 5,
        title: "Magic Mirror Photo Frame",
        category: "Photo Frames",
        price: "₹699",
        description: "Works as a mirror when off, reveals your photo when switched on.",
        images: [imageUrls[10]],
        plans: [
            {feature: "Round Shape", price: "₹699"},
            {feature: "Heart Shape", price: "₹799"},
            {feature: "With Clock", price: "₹999"}
        ]
    },
    {
        id: 6,
        title: "Handcrafted Couple Miniatures",
        category: "Handmade Keepsakes",
        price: "₹1299",
        description: "Cute personalized clay miniatures of you and your loved one.",
        images: [imageUrls[9]],
        plans: [
            {feature: "Standard Base", price: "₹1299"},
            {feature: "Wooden Base with Name", price: "₹1499"},
            {feature: "Glass Dome Enclosure", price: "₹1899"}
        ]
    },
    {
        id: 7,
        title: "Customized LED Name Board",
        category: "LED Gifts",
        price: "₹1499",
        description: "Bright and stylish neon LED sign for room decor or gifting.",
        images: [imageUrls[6]],
        plans: [
            {feature: "Up to 5 Letters", price: "₹1499"},
            {feature: "Up to 10 Letters", price: "₹2299"},
            {feature: "Custom Logo/Shape", price: "₹2999"}
        ]
    },
    {
        id: 8,
        title: "Pull Me Up Photo Box",
        category: "Surprise Boxes",
        price: "₹599",
        description: "A fun little box where a string of your favorite photos pulls up continuously.",
        images: [imageUrls[3]],
        plans: [
            {feature: "10 Photos", price: "₹599"},
            {feature: "15 Photos", price: "₹749"},
            {feature: "20 Photos", price: "₹899"}
        ]
    },
    {
        id: 9,
        title: "Personalized Magic Mug",
        category: "Handmade Keepsakes",
        price: "₹399",
        description: "Pour hot liquid to reveal a hidden photo and message on the mug.",
        images: [imageUrls[7], imageUrls[8]],
        plans: [
            {feature: "Standard Magic Mug", price: "₹399"},
            {feature: "Heart Handle Magic Mug", price: "₹499"},
            {feature: "Couple Mug Set (2 pcs)", price: "₹899"}
        ]
    },
    {
        id: 10,
        title: "Pop-up Cube Surprise",
        category: "Surprise Boxes",
        price: "₹699",
        description: "Exciting jumping photo cubes that pop out when the box is opened.",
        images: [imageUrls[2]],
        plans: [
            {feature: "4 Cubes", price: "₹699"},
            {feature: "6 Cubes", price: "₹899"},
            {feature: "8 Cubes", price: "₹1099"}
        ]
    },
    {
        id: 11,
        title: "Spotify Code Plaque",
        category: "Photo Frames",
        price: "₹599",
        description: "Acrylic photo plaque with a scannable Spotify code of your favorite song.",
        images: [imageUrls[5], imageUrls[11]],
        plans: [
            {feature: "A5 Size", price: "₹599"},
            {feature: "A4 Size", price: "₹799"},
            {feature: "With Wooden LED Base", price: "₹1099"}
        ]
    },
    {
        id: 12,
        title: "Message in a Bottle",
        category: "Handmade Keepsakes",
        price: "₹299",
        description: "A cute vintage bottle containing tiny handmade scrolls with your messages.",
        images: [imageUrls[9]],
        plans: [
            {feature: "10 Reasons Why", price: "₹299"},
            {feature: "30 Messages", price: "₹499"},
            {feature: "50 Messages in Big Jar", price: "₹699"}
        ]
    }
];

// --- Variables & Elements ---
let currentCategory = "All";
let visibleItems = 8;
const productsGrid = document.getElementById("products-grid");
const showMoreBtn = document.getElementById("show-more-btn");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchBar = document.querySelector(".search-bar");
const searchClear = document.querySelector(".search-clear");
const searchIcon = document.querySelector(".search-icon");
const mobileSearchToggle = document.querySelector(".mobile-search-toggle");
const searchContainer = document.querySelector(".search-container");
let searchQuery = "";

// --- Render Cards ---
function renderCards() {
    if (!productsGrid) {
        console.error('products-grid element not found');
        return;
    }
    
    productsGrid.innerHTML = "";
    
    // Filter products
    let filteredProducts = currentCategory === "All" 
        ? products 
        : products.filter(p => p.category === currentCategory);
        
    // Apply search query filter
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(p => 
            p.title.toLowerCase().includes(searchQuery) ||
            p.description.toLowerCase().includes(searchQuery)
        );
    }
        
    // Show "No matching items" message if no results
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <p>No matching items found</p>
            </div>
        `;
        if (showMoreBtn) showMoreBtn.style.display = "none";
        return;
    }
    
    // Slice for pagination
    const productsToShow = filteredProducts.slice(0, visibleItems);
    
    productsToShow.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card reveal";
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${product.images[0]}" alt="${product.title}" class="card-img" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmNWZmIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzRhNGFiYyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIGxvYWRpbmc8L3RleHQ+PC9zdmc+'" loading="lazy">
            </div>
            <div class="card-body">
                <h3 class="card-title">${product.title}</h3>
                <p class="card-desc">${product.description}</p>
                <p class="card-price">${product.price}</p>
            </div>
        `;
        
        // Add click listener for modal
        card.addEventListener("click", () => openModal(product));
        
        productsGrid.appendChild(card);
    });
    
    // Add revealed class to make cards visible
    setTimeout(() => {
        const newCards = document.querySelectorAll(".product-card.reveal");
        newCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add("revealed");
                card.style.opacity = "1";
            }, index * 50);
        });
    }, 10);

    // Hide/Show 'Show More' button
    if (visibleItems >= filteredProducts.length) {
        if (showMoreBtn) showMoreBtn.style.display = "none";
    } else {
        if (showMoreBtn) showMoreBtn.style.display = "inline-block";
    }
}

// --- Search Logic ---
if (searchBar) {
    searchBar.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        visibleItems = 8; // Reset pagination on search
        
        // Show/hide clear button and search icon based on input
        if (searchQuery) {
            if (searchClear) searchClear.classList.add("visible");
            if (searchIcon) searchIcon.style.display = "none";
        } else {
            if (searchClear) searchClear.classList.remove("visible");
            if (searchIcon) searchIcon.style.display = "block";
        }
        
        renderCards();
    });
}

// Clear search button
if (searchClear) {
    searchClear.addEventListener("click", () => {
        if (searchBar) searchBar.value = "";
        searchQuery = "";
        searchClear.classList.remove("visible");
        if (searchIcon) searchIcon.style.display = "block";
        visibleItems = 8;
        renderCards();
        if (searchBar) searchBar.focus();
    });
}

// Mobile search toggle
if (mobileSearchToggle && searchContainer) {
    mobileSearchToggle.addEventListener("click", () => {
        searchContainer.classList.toggle("active");
        if (searchContainer.classList.contains("active") && searchBar) {
            searchBar.focus();
        }
    });
}

// --- Filter Logic ---
if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            
            // Reset variables and render
            currentCategory = e.target.getAttribute("data-filter");
            visibleItems = 8;
            renderCards();
        });
    });
}

// --- Show More Logic ---
if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
        visibleItems += 8;
        renderCards();
    });
}

// --- Product Modal Logic ---
const modal = document.getElementById("product-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalPlansList = document.getElementById("modal-plans-list");
const modalImageContainer = document.getElementById("modal-image-container");

function openModal(product) {
    if (!modalTitle || !modalDesc || !modalPlansList || !modalImageContainer) return;
    
    modalTitle.textContent = product.title;
    modalDesc.textContent = product.description;
    
    // Render Plans
    modalPlansList.innerHTML = "";
    product.plans.forEach(plan => {
        const li = document.createElement("li");
        li.className = "plan-item";
        li.innerHTML = `
            <span class="plan-feature">${plan.feature}</span>
            <span class="plan-price">${plan.price}</span>
        `;
        modalPlansList.appendChild(li);
    });
    
    // Render Images (Static vs Carousel)
    modalImageContainer.innerHTML = "";
    if (product.images.length === 1) {
        modalImageContainer.innerHTML = `<img src="${product.images[0]}" alt="${product.title}" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmNWZmIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzRhNGFiYyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIGxvYWRpbmc8L3RleHQ+PC9zdmc+'">`;
    } else {
        // Build Carousel
        let carouselHTML = `
            <div class="carousel">
                <div class="carousel-inner" id="modal-carousel-inner">
                    ${product.images.map((img, idx) => `
                        <div class="carousel-item ${idx === 0 ? 'active' : ''}">
                            <img src="${img}" alt="${product.title} image ${idx + 1}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmNWZmIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzRhNGFiYyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIGxvYWRpbmc8L3RleHQ+PC9zdmc+'" style="width:100%; height:100%; object-fit:cover;">
                        </div>
                    `).join('')}
                </div>
                <button class="carousel-control prev" onclick="moveModalCarousel(-1)"><ion-icon name="chevron-back-outline"></ion-icon></button>
                <button class="carousel-control next" onclick="moveModalCarousel(1)"><ion-icon name="chevron-forward-outline"></ion-icon></button>
                <div class="carousel-dots" id="modal-carousel-dots">
                    ${product.images.map((_, idx) => `
                        <span class="dot ${idx === 0 ? 'active' : ''}" onclick="setModalCarousel(${idx})"></span>
                    `).join('')}
                </div>
            </div>
        `;
        modalImageContainer.innerHTML = carouselHTML;
        window.currentModalImageIndex = 0;
        window.modalImageCount = product.images.length;
    }
    
    if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeModal() {
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

if (modalClose) {
    modalClose.addEventListener("click", closeModal);
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
}

// Modal Carousel Controls
window.moveModalCarousel = function(dir) {
    const newIdx = (window.currentModalImageIndex + dir + window.modalImageCount) % window.modalImageCount;
    setModalCarousel(newIdx);
};

window.setModalCarousel = function(idx) {
    window.currentModalImageIndex = idx;
    const items = document.querySelectorAll("#modal-carousel-inner .carousel-item");
    const dots = document.querySelectorAll("#modal-carousel-dots .dot");
    
    items.forEach(item => item.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));
    
    if (items[idx] && dots[idx]) {
        items[idx].classList.add("active");
        dots[idx].classList.add("active");
    }
};

// --- Main Hero Carousel Logic ---
let currentHeroImg = 0;
const heroItems = document.querySelectorAll(".hero .carousel-item");
const heroDots = document.querySelectorAll(".hero .dot");
const heroPrev = document.querySelector(".hero .prev");
const heroNext = document.querySelector(".hero .next");

function updateHeroCarousel() {
    if (heroItems.length === 0) return;
    heroItems.forEach(item => item.classList.remove("active"));
    heroDots.forEach(dot => dot.classList.remove("active"));
    
    heroItems[currentHeroImg].classList.add("active");
    if (heroDots[currentHeroImg]) heroDots[currentHeroImg].classList.add("active");
}

function moveHeroCarousel(dir) {
    if (heroItems.length === 0) return;
    currentHeroImg = (currentHeroImg + dir + heroItems.length) % heroItems.length;
    updateHeroCarousel();
}

if (heroPrev) {
    heroPrev.addEventListener("click", () => moveHeroCarousel(-1));
}

if (heroNext) {
    heroNext.addEventListener("click", () => moveHeroCarousel(1));
}

if (heroDots.length > 0) {
    heroDots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
            currentHeroImg = idx;
            updateHeroCarousel();
        });
    });
}

// Auto slide hero carousel
setInterval(() => {
    moveHeroCarousel(1);
}, 5000);

// --- FAQ Accordion Logic ---
const accordionHeaders = document.querySelectorAll(".accordion-header");
accordionHeaders.forEach(header => {
    header.addEventListener("click", () => {
        const content = header.nextElementSibling;
        const isActive = header.classList.contains("active");
        
        // Close all
        accordionHeaders.forEach(h => {
            h.classList.remove("active");
            if (h.nextElementSibling) {
                h.nextElementSibling.style.maxHeight = null;
            }
        });
        
        // Open clicked if it wasn't active
        if (!isActive && content) {
            header.classList.add("active");
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});

// --- Scroll Reveal Animations & Sticky Header ---
const header = document.querySelector(".header");

const revealOnScroll = () => {
    const winHeight = window.innerHeight;
    const revealPoint = 150;
    
    // Check for reveals that need to be shown
    const allReveals = document.querySelectorAll(".reveal:not(.revealed)");
    allReveals.forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < winHeight - revealPoint) {
            reveal.classList.add("revealed");
        }
    });

    // Sticky Header Styling
    if (header) {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
            header.style.padding = "10px 0";
        } else {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
            header.style.padding = "15px 0";
        }
    }
};

window.addEventListener("scroll", revealOnScroll);

// --- Form Validation ---
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name")?.value.trim();
        const mobile = document.getElementById("mobile")?.value.trim();
        if (name && mobile) {
            alert("Thanks, " + name + "! Your message has been sent successfully.");
            contactForm.reset();
        } else {
            alert("Please fill in the required fields.");
        }
    });
}

// --- Mobile Bottom Nav Active State & Smooth Scroll ---
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".mobile-navbar .nav-item");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(item => {
        item.classList.remove("active");
        const href = item.getAttribute("href");
        if (href && href.includes(current)) {
            item.classList.add("active");
        }
    });
});

// Initialize First Render
document.addEventListener("DOMContentLoaded", () => {
    console.log('DOM loaded, rendering cards...');
    renderCards();
    revealOnScroll();
    console.log('Products count:', products.length);
});