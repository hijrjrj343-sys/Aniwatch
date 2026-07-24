// ===== Data =====
const animeData = {
    trending: [
        { id: 1, title: "ون بيس", image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400", rating: 9.5, episode: "1085", type: "أنمي", progress: 75 },
        { id: 2, title: "ناروتو شيبودن", image: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400", rating: 9.2, episode: "500", type: "أنمي", progress: 100 },
        { id: 3, title: "آتاك أون تايتان", image: "https://images.unsplash.com/photo-1607604276583-4c35e1eef23e?w=400", rating: 9.0, episode: "87", type: "أنمي", progress: 60 },
        { id: 4, title: "المحقق كونان", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400", rating: 8.8, episode: "1100", type: "أنمي", progress: 45 },
        { id: 5, title: "دراغون بول سوبر", image: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400", rating: 8.9, episode: "131", type: "أنمي", progress: 80 },
        { id: 6, title: "بوروتو", image: "https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=400", rating: 8.5, episode: "290", type: "أنمي", progress: 30 }
    ],
    newReleases: [
        { id: 7, title: "كيمي نو تودوكي", image: "https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=400", rating: 8.7, episode: "12", type: "جديد", badge: "new" },
        { id: 8, title: "سباي إكس فاميلي", image: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400", rating: 9.1, episode: "25", type: "جديد", badge: "new" },
        { id: 9, title: "جوجوتسو كايسين", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400", rating: 9.3, episode: "47", type: "جديد", badge: "new" },
        { id: 10, title: "ديمون سلاير", image: "https://images.unsplash.com/photo-1515705576963-95cad62945b6?w=400", rating: 9.4, episode: "55", type: "جديد", badge: "new" },
        { id: 11, title: "ماي هيرو أكاديميا", image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400", rating: 8.6, episode: "138", type: "جديد", badge: "new" },
        { id: 12, title: "ван بانش مان", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400", rating: 8.9, episode: "24", type: "جديد", badge: "new" }
    ],
    popularAnime: [
        { id: 13, title: "كليبيد", image: "https://images.unsplash.com/photo-1614850715649-1d0106566673?w=400", rating: 9.6, episode: "4", type: "أنمي", badge: "hot" },
        { id: 14, title: "فينلاند ساغا", image: "https://images.unsplash.com/photo-1560972550-aba3456b5564?w=400", rating: 9.0, episode: "48", type: "أنمي", badge: "episode" },
        { id: 15, title: "مانغا ون بانش", image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400", rating: 8.8, episode: "24", type: "أنمي" },
        { id: 16, title: "نهاية الهيكل", image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400", rating: 9.2, episode: "12", type: "أنمي", badge: "new" }
    ],
    categories: {
        action: [
            { id: 17, title: "أكشن ملحمي 1", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400", rating: 8.5, episode: "24", type: "أكشن" },
            { id: 18, title: "محارب الظلام", image: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400", rating: 8.8, episode: "12", type: "أكشن" }
        ],
        romance: [
            { id: 19, title: "حب في الربيع", image: "https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=400", rating: 8.2, episode: "13", type: "رومانسي" },
            { id: 20, title: "أميرتي", image: "https://images.unsplash.com/photo-1515705576963-95cad62945b6?w=400", rating: 8.6, episode: "24", type: "رومانسي" }
        ],
        comedy: [
            { id: 21, title: "مغامرات مضحكة", image: "https://images.unsplash.com/photo-1607604276583-4c35e1eef23e?w=400", rating: 8.0, episode: "50", type: "كوميدي" },
            { id: 22, title: "إيقاع الحب", image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400", rating: 8.4, episode: "12", type: "كوميدي" }
        ]
    }
};

// ===== DOM Elements =====
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');
const scrollTopBtn = document.getElementById('scrollTop');
const videoModal = document.getElementById('videoModal');
const closeModal = document.getElementById('closeModal');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');
const playHeroBtn = document.getElementById('playHeroBtn');
const detailsHeroBtn = document.getElementById('detailsHeroBtn');

// ===== State =====
let currentSlide = 0;
let isDarkMode = true;
let currentCategory = 'home';

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderContent();
    setupEventListeners();
    createParticles();
    startHeroSlider();
    setupScrollAnimations();
}

// ===== Render Content =====
function renderContent() {
    renderGrid('trendingGrid', animeData.trending);
    renderGrid('newReleasesGrid', animeData.newReleases);
    renderGrid('popularAnimeGrid', animeData.popularAnime);
}

function renderGrid(gridId, data) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    
    grid.innerHTML = data.map((item, index) => createContentCard(item, index)).join('');
    
    // Add click listeners
    grid.querySelectorAll('.content-card').forEach((card, index) => {
        card.addEventListener('click', () => openVideoModal(data[index]));
    });
}

function createContentCard(item, index) {
    const badges = {
        'new': '<span class="card-badge new">جديد</span>',
        'episode': '<span class="card-badge episode">حلقة جديدة</span>',
        'hot': '<span class="card-badge hot">رائج</span>'
    };
    
    const badge = item.badge ? badges[item.badge] : '';
    const progress = item.progress ? `<div class="card-progress"><div class="card-progress-bar" style="width: ${item.progress}%"></div></div>` : '';
    
    return `
        <div class="content-card animate-fadeInUp" style="animation-delay: ${index * 0.1}s">
            <div class="card-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="card-overlay"></div>
                <div class="card-play"><i class="fas fa-play"></i></div>
                ${badge}
            </div>
            <div class="card-info">
                <h3 class="card-title">${item.title}</h3>
                <div class="card-meta">
                    <span class="card-rating">
                        <i class="fas fa-star"></i>
                        ${item.rating}
                    </span>
                    <span>${item.type}</span>
                </div>
                <div class="card-subtitle">
                    <i class="fas fa-film"></i>
                    الحلقة ${item.episode}
                </div>
                ${progress}
            </div>
        </div>
    `;
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Scroll to top button
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Navigation
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.dataset.category;
            updateActiveCategory(category);
            
            // Close mobile menu if open
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Search
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        filterContent(query);
    });
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Scroll to top
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Video modal
    closeModal.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeVideoModal();
        }
    });
    
    // Hero buttons
    playHeroBtn.addEventListener('click', () => {
        openVideoModal({
            title: 'مرحباً بك في AniWatch',
            views: '1.2M',
            date: '2024',
            duration: '00:30',
            description: 'استمتع بمشاهدة أفضل أنمي والكرتون المدبلج والمترجم بالعربية'
        });
    });
    
    // Slider controls
    prevSlideBtn.addEventListener('click', () => changeSlide(-1));
    nextSlideBtn.addEventListener('click', () => changeSlide(1));
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeVideoModal();
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===== Category Navigation =====
function updateActiveCategory(category) {
    currentCategory = category;
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.category === category) {
            link.classList.add('active');
        }
    });
    
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.category === category) {
            link.classList.add('active');
        }
    });
    
    // Scroll to content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== Search =====
function filterContent(query) {
    if (!query) {
        renderContent();
        return;
    }
    
    const allData = [
        ...animeData.trending,
        ...animeData.newReleases,
        ...animeData.popularAnime
    ];
    
    const filtered = allData.filter(item => 
        item.title.includes(query) || item.type.includes(query)
    );
    
    const trendingGrid = document.getElementById('trendingGrid');
    if (trendingGrid) {
        trendingGrid.innerHTML = filtered.length > 0 
            ? filtered.map((item, index) => createContentCard(item, index)).join('')
            : '<p style="text-align: center; color: var(--text-muted); grid-column: 1/-1; padding: 50px;">لا توجد نتائج</p>';
    }
}

// ===== Theme Toggle =====
function toggleTheme() {
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        document.documentElement.style.setProperty('--bg-dark', '#0a0a0f');
        document.documentElement.style.setProperty('--bg-card', '#14141f');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.documentElement.style.setProperty('--bg-dark', '#f5f5f5');
        document.documentElement.style.setProperty('--bg-card', '#ffffff');
        document.documentElement.style.setProperty('--text-primary', '#1a1a2e');
        document.documentElement.style.setProperty('--text-secondary', '#666');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// ===== Hero Slider =====
function startHeroSlider() {
    setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// ===== Video Modal =====
function openVideoModal(item) {
    const videoTitle = document.getElementById('videoTitle');
    const videoViews = document.getElementById('videoViews');
    const videoDate = document.getElementById('videoDate');
    const videoDuration = document.getElementById('videoDuration');
    const videoDescription = document.getElementById('videoDescription');
    
    videoTitle.textContent = item.title || 'عنوان الفيديو';
    videoViews.textContent = item.views || Math.floor(Math.random() * 1000000).toLocaleString();
    videoDate.textContent = item.date || '2024';
    videoDuration.textContent = item.duration || '24:00';
    videoDescription.textContent = item.description || `مشاهدة ${item.title || 'هذا المحتوى'} أونلاين بجودة عالية مع ترجمة عربية احترافية.`;
    
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    videoModal.classList.remove('active');
    document.body.style.overflow = '';
    
    const video = document.getElementById('videoPlayer');
    if (video) {
        video.pause();
    }
}

// ===== Particles Effect =====
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${10 + Math.random() * 10}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particlesContainer.appendChild(particle);
    }
}

// ===== Scroll Animations =====
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.content-section').forEach(section => {
        observer.observe(section);
    });
}

// ===== Utility Functions =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== Category Cards Click =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category;
        updateActiveCategory(category);
    });
});

// ===== Touch/Swipe Support for Hero =====
let touchStartX = 0;
let touchEndX = 0;

const hero = document.getElementById('hero');
if (hero) {
    hero.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    hero.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
}

function handleSwipe() {
    const swipeThreshold = 50;
    
    if (touchStartX - touchEndX > swipeThreshold) {
        changeSlide(1); // Swipe left
    }
    
    if (touchEndX - touchStartX > swipeThreshold) {
        changeSlide(-1); // Swipe right
    }
}

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search focus
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Arrow keys for hero slider
    if (e.key === 'ArrowLeft') {
        changeSlide(1);
    }
    if (e.key === 'ArrowRight') {
        changeSlide(-1);
    }
});

// ===== Performance: Lazy load images =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== Console Easter Egg =====
console.log('%c🎌 AniWatch', 'font-size: 40px; font-weight: bold; color: #e50914;');
console.log('%cمرحباً بك في AniWatch!', 'font-size: 16px; color: #6c5ce7;');
console.log('%cاستمتع بمشاهدة أنمي والكرتون المفضل لديك', 'font-size: 14px; color: #00d2d3;');
