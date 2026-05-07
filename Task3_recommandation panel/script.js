// --- Premium Popular Dataset ---
const dataset = [
    { id: 1, title: "Harry Potter and the Sorcerer's Stone", category: "Fantasy", image: "https://images.unsplash.com/photo-1618944883492-4916a4b1e550?auto=format&fit=crop&w=500&q=80", desc: "An orphaned boy enrolls in a school of wizardry, where he learns the truth about himself.", rating: 4.8, trending: true },
    { id: 2, title: "The Avengers", category: "Action", image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?auto=format&fit=crop&w=500&q=80", desc: "Earth's mightiest heroes must come together and learn to fight as a team.", rating: 4.7, trending: true },
    { id: 3, title: "Inception", category: "Sci-Fi", image: "https://images.unsplash.com/photo-1502481851512-e9e2529bfbf9?auto=format&fit=crop&w=500&q=80", desc: "A thief who steals corporate secrets through the use of dream-sharing technology.", rating: 4.9, trending: false },
    { id: 4, title: "The Dark Knight", category: "Action", image: "https://images.unsplash.com/photo-1509347528160-9a9e3374fcac?auto=format&fit=crop&w=500&q=80", desc: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.", rating: 4.9, trending: false },
    { id: 5, title: "Interstellar", category: "Sci-Fi", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=500&q=80", desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", rating: 4.8, trending: true },
    { id: 6, title: "Stranger Things", category: "Thriller", image: "https://images.unsplash.com/photo-1503149779833-1de50ebe5f8a?auto=format&fit=crop&w=500&q=80", desc: "When a young boy disappears, his mother, a police chief and his friends must confront supernatural forces.", rating: 4.6, trending: true },
    { id: 7, title: "Breaking Bad", category: "Drama", image: "https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?auto=format&fit=crop&w=500&q=80", desc: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine.", rating: 4.9, trending: false },
    { id: 8, title: "Grand Theft Auto V", category: "Gaming", image: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&w=500&q=80", desc: "Three very different criminals team up for a series of daring and profitable heists.", rating: 4.8, trending: true },
    { id: 9, title: "The Witcher 3: Wild Hunt", category: "Gaming", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80", desc: "As war rages on throughout the Northern Realms, you take on the greatest contract of your life.", rating: 4.9, trending: false },
    { id: 10, title: "Cyberpunk 2077", category: "Gaming", image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=500&q=80", desc: "An open-world, action-adventure story set in Night City, a megalopolis obsessed with power.", rating: 4.2, trending: false },
    { id: 11, title: "Naruto", category: "Animation", image: "https://images.unsplash.com/photo-1610375461246-83ff852e5313?auto=format&fit=crop&w=500&q=80", desc: "Naruto Uzumaki, a mischievous adolescent ninja, struggles as he searches for recognition.", rating: 4.7, trending: true },
    { id: 12, title: "Attack on Titan", category: "Animation", image: "https://images.unsplash.com/photo-1542442828-287217bfb85f?auto=format&fit=crop&w=500&q=80", desc: "After his hometown is destroyed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans.", rating: 4.9, trending: false },
    { id: 13, title: "The Office", category: "Comedy", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80", desc: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes.", rating: 4.8, trending: true },
    { id: 14, title: "Friends", category: "Comedy", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=500&q=80", desc: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.", rating: 4.7, trending: false },
    { id: 15, title: "Red Dead Redemption 2", category: "Gaming", image: "https://images.unsplash.com/photo-1552308995-2baac1ad5490?auto=format&fit=crop&w=500&q=80", desc: "Amidst the decline of the Wild West at the turn of the 20th century.", rating: 4.9, trending: true },
    { id: 16, title: "The Weeknd - After Hours", category: "Music", image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=500&q=80", desc: "A cinematic musical journey into the night.", rating: 4.6, trending: false },
    { id: 17, title: "Daft Punk - Discovery", category: "Music", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=500&q=80", desc: "Electronic music legends redefine the genre.", rating: 4.8, trending: false },
    { id: 18, title: "Minecraft", category: "Gaming", image: "https://images.unsplash.com/photo-1607513746994-51f730a44832?auto=format&fit=crop&w=500&q=80", desc: "Explore infinite worlds and build everything from the simplest of homes to the grandest of castles.", rating: 4.8, trending: true },
];

// Extract unique categories
const categories = [...new Set(dataset.map(item => item.category))].sort();

// --- State ---
let userPreferences = JSON.parse(localStorage.getItem('smartRecommenderPrefs')) || [];
let searchQuery = '';
let currentSort = 'rating';

// --- DOM Elements ---
const categoryChipsContainer = document.getElementById('categoryChips');
const recommendationsGrid = document.getElementById('recommendationsGrid');
const trendingGrid = document.getElementById('trendingGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const resetBtn = document.getElementById('resetBtn');
const emptyResetBtn = document.getElementById('emptyResetBtn');
const sortSelect = document.getElementById('sortSelect');

// --- Initialization ---
function init() {
    renderCategoryChips();
    renderTrending();
    updateRecommendations();
    setupEventListeners();
}

// --- Render Functions ---
function renderCategoryChips() {
    categoryChipsContainer.innerHTML = '';
    
    categories.forEach(category => {
        const chip = document.createElement('div');
        chip.className = `chip ${userPreferences.includes(category) ? 'active' : ''}`;
        chip.dataset.category = category; // Used for CSS styling
        
        // Add an icon based on category for extra flair
        let iconHtml = '';
        if(category === 'Gaming') iconHtml = '<i class="fa-solid fa-gamepad"></i> ';
        if(category === 'Action') iconHtml = '<i class="fa-solid fa-bolt"></i> ';
        if(category === 'Sci-Fi') iconHtml = '<i class="fa-solid fa-rocket"></i> ';
        if(category === 'Comedy') iconHtml = '<i class="fa-solid fa-masks-theater"></i> ';
        if(category === 'Drama') iconHtml = '<i class="fa-solid fa-face-sad-tear"></i> ';
        if(category === 'Music') iconHtml = '<i class="fa-solid fa-music"></i> ';
        if(category === 'Fantasy') iconHtml = '<i class="fa-solid fa-wand-magic-sparkles"></i> ';
        if(category === 'Thriller') iconHtml = '<i class="fa-solid fa-ghost"></i> ';
        if(category === 'Animation') iconHtml = '<i class="fa-solid fa-pen-nib"></i> ';

        chip.innerHTML = `${iconHtml} ${category}`;
        
        chip.addEventListener('click', () => toggleCategory(category, chip));
        
        categoryChipsContainer.appendChild(chip);
    });
}

function createCardHTML(item, isTrending = false) {
    return `
        <div class="card" style="animation-delay: ${Math.random() * 0.3}s">
            <div class="card-image-wrapper ${isTrending ? 'trending' : ''}">
                <img src="${item.image}" alt="${item.title}" class="card-image" loading="lazy">
                <div class="card-gradient"></div>
                <span class="card-category">${item.category}</span>
                <div class="card-content-overlay">
                    <h3 class="card-title">${item.title}</h3>
                    <p class="card-desc">${item.desc}</p>
                    <div class="card-footer">
                        <div class="rating">
                            <i class="fa-solid fa-star"></i>
                            <span>${item.rating.toFixed(1)}</span>
                        </div>
                        <button class="action-btn" title="Watch Now">
                            <i class="fa-solid fa-play"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderTrending() {
    const trendingItems = dataset.filter(item => item.trending).slice(0, 4);
    trendingGrid.innerHTML = trendingItems.map(item => createCardHTML(item, true)).join('');
}

function updateRecommendations() {
    // 1. Filter by category
    let filtered = dataset;
    if (userPreferences.length > 0) {
        filtered = filtered.filter(item => userPreferences.includes(item.category));
    }

    // 2. Filter by search query
    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.desc.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
    }

    // 3. Sort
    filtered.sort((a, b) => {
        if (currentSort === 'rating') {
            return b.rating - a.rating;
        } else if (currentSort === 'name') {
            return a.title.localeCompare(b.title);
        }
        return 0;
    });

    // 4. Render
    if (filtered.length === 0) {
        recommendationsGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        recommendationsGrid.innerHTML = filtered.map(item => createCardHTML(item)).join('');
    }
}

// --- Interaction Logic ---
function toggleCategory(category, chipElement) {
    const index = userPreferences.indexOf(category);
    
    if (index === -1) {
        userPreferences.push(category);
        chipElement.classList.add('active');
    } else {
        userPreferences.splice(index, 1);
        chipElement.classList.remove('active');
    }
    
    // Save to local storage
    localStorage.setItem('smartRecommenderPrefs', JSON.stringify(userPreferences));
    
    // Update view
    updateRecommendations();

    // Scroll to the recommendations section so user can see what changed
    document.querySelector('.recommendations-section').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
}

function resetFilters() {
    userPreferences = [];
    searchQuery = '';
    searchInput.value = '';
    currentSort = 'rating';
    sortSelect.value = 'rating';
    
    localStorage.removeItem('smartRecommenderPrefs');
    
    renderCategoryChips();
    updateRecommendations();
}

// --- Event Listeners ---
function setupEventListeners() {
    // Search with debounce
    let timeout = null;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            searchQuery = e.target.value;
            updateRecommendations();
            document.querySelector('.recommendations-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 400);
    });

    // Reset buttons
    resetBtn.addEventListener('click', resetFilters);
    emptyResetBtn.addEventListener('click', resetFilters);

    // Sort select
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        updateRecommendations();
    });
}

// Bootstrap app
document.addEventListener('DOMContentLoaded', init);
