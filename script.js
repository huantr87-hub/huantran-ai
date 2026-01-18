/* 
   Huân Trần AI - Enhanced JavaScript
   Features: Urgency, Lightbox, Lead Collection, Behavior Tracking
*/

document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('header');
    const backToTopBtn = document.getElementById('backToTop');
    const urgencyBar = document.getElementById('urgency-bar');

    // ===== URGENCY BAR =====
    if (urgencyBar) {
        document.body.classList.add('has-urgency-bar');
    }

    // ===== SCROLL HANDLER =====
    const handleScroll = () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        // Track scroll depth
        trackScrollDepth();
    };

    window.addEventListener('scroll', handleScroll);

    // ===== BACK TO TOP =====
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#gift-popup') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = urgencyBar ? 120 : 80;
                const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });

                // Track section view
                trackEvent('section_view', href);
            }
        });
    });

    // ===== COUNTDOWN TIMER =====
    function startCountdown() {
        const countdownElements = [
            document.getElementById('countdown'),
            document.getElementById('popup-countdown')
        ];

        let now = new Date();
        let endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

        function updateTimer() {
            now = new Date();
            let diff = endOfDay - now;

            if (diff <= 0) {
                endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 23, 59, 59);
                diff = endOfDay - now;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

            countdownElements.forEach(el => { if (el) el.textContent = timeString; });
        }

        updateTimer();
        setInterval(updateTimer, 1000);
    }
    startCountdown();

    // ===== LIVE VIEWERS =====
    function simulateLiveViewers() {
        const viewerElement = document.getElementById('live-viewers');
        if (!viewerElement) return;

        let baseViewers = 127;
        setInterval(() => {
            const change = Math.floor(Math.random() * 14) - 5;
            baseViewers = Math.max(100, Math.min(200, baseViewers + change));
            viewerElement.textContent = baseViewers;
        }, 5000);
    }
    simulateLiveViewers();

    // ===== SPOTS LEFT =====
    function simulateSpots() {
        const spotElements = [
            document.getElementById('spots-left'),
            document.getElementById('newsletter-spots'),
            document.getElementById('popup-spots')
        ];

        let spots = 47;
        setInterval(() => {
            if (spots > 15) {
                spots -= 1;
                spotElements.forEach(el => { if (el) el.textContent = spots; });
            }
        }, Math.random() * 30000 + 30000);
    }
    simulateSpots();

    // ===== LEAD FORM SUBMISSION =====
    const leadForm = document.getElementById('lead-form');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(leadForm);
            const leadData = {
                name: formData.get('name'),
                email: formData.get('email'),
                zalo: formData.get('zalo'),
                timestamp: new Date().toISOString(),
                page: window.location.href,
                source: 'gift_popup'
            };

            // Save lead to localStorage (for demo)
            saveLeadToStorage(leadData);

            // Track conversion
            trackEvent('lead_captured', leadData);

            // Show success
            const btn = leadForm.querySelector('button');
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Đang gửi giáo trình...';
            btn.style.background = '#22c55e';

            setTimeout(() => {
                closeGiftPopup();
                showSuccessMessage(leadData.name);

                // Optional: Redirect to affiliate link
                // window.open('YOUR_AFFILIATE_LINK', '_blank');
            }, 1500);
        });
    }

    // ===== AUTO POPUP =====
    setTimeout(() => {
        if (!sessionStorage.getItem('popupShown')) {
            openGiftPopup();
            sessionStorage.setItem('popupShown', 'true');
            trackEvent('popup_shown', 'auto_10s');
        }
    }, 10000);

    // ===== EXIT INTENT =====
    document.addEventListener('mouseout', (e) => {
        if (e.clientY < 10 && !sessionStorage.getItem('exitPopupShown')) {
            openGiftPopup();
            sessionStorage.setItem('exitPopupShown', 'true');
            trackEvent('popup_shown', 'exit_intent');
        }
    });

    // ===== TRACK PAGE VIEW =====
    trackEvent('page_view', window.location.pathname);

    console.log("✨ Huân Trần AI Website Loaded!");
    console.log("📊 Tracking & Lead Collection Active!");
});

// ========== GLOBAL FUNCTIONS ==========

// Popup functions
function openGiftPopup() {
    const popup = document.getElementById('gift-popup');
    if (popup) {
        popup.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        trackEvent('popup_opened', 'gift_popup');
    }
}

function closeGiftPopup() {
    const popup = document.getElementById('gift-popup');
    if (popup) {
        popup.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function closeUrgencyBar() {
    const bar = document.getElementById('urgency-bar');
    if (bar) {
        bar.style.display = 'none';
        document.body.classList.remove('has-urgency-bar');
    }
}

// ========== IMAGE LIGHTBOX ==========
function openImageLightbox(imageSrc) {
    const lightbox = document.getElementById('image-lightbox');
    const lightboxImg = document.getElementById('lightbox-image');
    if (lightbox && lightboxImg) {
        lightboxImg.src = imageSrc;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        trackEvent('image_viewed', imageSrc);
    }
}

function closeImageLightbox() {
    const lightbox = document.getElementById('image-lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Close with Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeGiftPopup();
        closeImageLightbox();
    }
});

// Click outside popup to close
document.addEventListener('click', (e) => {
    if (e.target.id === 'gift-popup') closeGiftPopup();
});

// ========== LEAD STORAGE (for demo) ==========
function saveLeadToStorage(leadData) {
    let leads = JSON.parse(localStorage.getItem('huantran_leads') || '[]');
    leads.push(leadData);
    localStorage.setItem('huantran_leads', JSON.stringify(leads));
    console.log('📧 Lead saved:', leadData);
}

function getLeadsFromStorage() {
    return JSON.parse(localStorage.getItem('huantran_leads') || '[]');
}

// ========== BEHAVIOR TRACKING ==========
let scrollTracked = { 25: false, 50: false, 75: false, 100: false };

function trackScrollDepth() {
    const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);

    [25, 50, 75, 100].forEach(depth => {
        if (scrollPercent >= depth && !scrollTracked[depth]) {
            scrollTracked[depth] = true;
            trackEvent('scroll_depth', `${depth}%`);
        }
    });
}

function trackEvent(eventType, eventData) {
    const event = {
        type: eventType,
        data: eventData,
        timestamp: new Date().toISOString(),
        url: window.location.href
    };

    // Save to localStorage (for demo)
    let events = JSON.parse(localStorage.getItem('huantran_events') || '[]');
    events.push(event);

    // Keep only last 100 events
    if (events.length > 100) events = events.slice(-100);
    localStorage.setItem('huantran_events', JSON.stringify(events));

    console.log('📊 Event tracked:', event);

    // Here you would send to your analytics service:
    // fetch('YOUR_ANALYTICS_ENDPOINT', { method: 'POST', body: JSON.stringify(event) });
}

function getTrackedEvents() {
    return JSON.parse(localStorage.getItem('huantran_events') || '[]');
}

// ========== SHOW SUCCESS MESSAGE ==========
function showSuccessMessage(name) {
    const message = document.createElement('div');
    message.innerHTML = `
        <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                    background: linear-gradient(135deg, #22c55e, #16a34a); color: white; 
                    padding: 40px 60px; border-radius: 20px; text-align: center; z-index: 4000;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.5); animation: popIn 0.3s ease;">
            <div style="font-size: 4rem; margin-bottom: 15px;">🎉</div>
            <h2 style="margin-bottom: 10px;">Chúc mừng ${name}!</h2>
            <p style="margin-bottom: 20px;">Giáo trình đã được gửi vào Email và Zalo của bạn!</p>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: white; color: #22c55e; border: none; padding: 12px 30px; 
                           border-radius: 8px; font-weight: 700; cursor: pointer;">
                OK, Tuyệt Vời!
            </button>
        </div>
    `;
    document.body.appendChild(message);
}

// ========== ADMIN: VIEW LEADS (for demo) ==========
// Open browser console and type: viewLeads() to see all captured leads
window.viewLeads = function () {
    console.table(getLeadsFromStorage());
};

// View tracked events: viewEvents()
window.viewEvents = function () {
    console.table(getTrackedEvents());
};
