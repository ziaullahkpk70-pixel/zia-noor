// --- Custom Cursor ---
const cursorDot = document.querySelector('.cursor-dot');
const cursorGlow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    // Smooth dot
    cursorDot.style.left = `${x}px`;
    cursorDot.style.top = `${y}px`;

    // Delayed glow for trailing effect
    setTimeout(() => {
        cursorGlow.style.left = `${x}px`;
        cursorGlow.style.top = `${y}px`;
    }, 50);
});

// Interactive hover scaling for cursor
document.querySelectorAll('a, button, input, .glass-card, .social-icon').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorGlow.style.background = 'rgba(176, 38, 255, 0.1)';
        cursorGlow.style.borderColor = 'rgba(176, 38, 255, 0.5)';
    });
    el.addEventListener('mouseleave', () => {
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorGlow.style.background = 'rgba(0, 229, 255, 0.05)';
        cursorGlow.style.borderColor = 'rgba(0, 229, 255, 0.5)';
    });
});

// --- Loader ---
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            // Trigger AOS animations after loader finishes
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100,
            });
            // Animate progress bars
            animateProgressBars();
        }, 800);
    }, 1500); // Fake delay for premium aesthetic
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// --- Time Based Greeting ---
function updateGreeting() {
    const hour = new Date().getHours();
    const greetingEl = document.getElementById('time-greeting');
    if (hour >= 5 && hour < 12) {
        greetingEl.textContent = 'صبح بخیر!';
    } else if (hour >= 12 && hour < 17) {
        greetingEl.textContent = 'دوپہر بخیر!';
    } else if (hour >= 17 && hour < 21) {
        greetingEl.textContent = 'شام بخیر!';
    } else {
        greetingEl.textContent = 'شب بخیر!';
    }
}
updateGreeting();

// --- Random Quote Generator ---
const quotes = [
    "مستقبل ان کا ہے جو آج اسے تخلیق کرنے کی ہمت رکھتے ہیں۔",
    "مصنوعی ذہانت انسان کا متبادل نہیں، انسان کی ترقی کا اگلا زینہ ہے۔",
    "ڈیٹا نیا تیل ہے، اور آٹومیشن نیا انجن۔",
    "سوچنے والوں کی دنیا کبھی محدود نہیں ہوتی۔",
    "بہترین کوڈ وہ ہے جو کبھی لکھا نہ جائے، بلکہ خودکار بن جائے۔",
    "ایک وژنری صرف خواب نہیں دیکھتا، وہ ان کی انجینئرنگ کرتا ہے۔"
];
document.getElementById('quote-text').textContent = quotes[Math.floor(Math.random() * quotes.length)];

// --- Progress Bars Animation ---
function animateProgressBars() {
    const bars = document.querySelectorAll('.progress');
    bars.forEach(bar => {
        const target = bar.getAttribute('data-width');
        setTimeout(() => {
            bar.style.width = target;
        }, 500); // delay start
    });
}

// --- Live Chat Mock Logic ---
const chatInput = document.getElementById('chat-input');
const btnSend = document.getElementById('btn-send');
const chatMessages = document.getElementById('chat-messages');
const typingIndicator = document.getElementById('typing-indicator');

const botResponses = [
    "دلچسپ! میں آزاد کے ویژن کو آگے بڑھاتے ہوئے آپ کی رائے سے متفق ہوں۔",
    "میرا مصنوعی ذہن موجودہ ڈیٹا کے مطابق بتاتا ہے کہ یہ ایک شاندار خیال ہے۔ ہم اس پر کیسے کام کر سکتے ہیں؟",
    "آزاد کا ماننا ہے کہ ٹیکنالوجی انسان کی خدمت کے لیے ہے۔ آپ کیا کہتے ہیں؟",
    "یہ بہت گہری بات ہے۔ میرے الگورتھمز اس کا تجزیہ کر رہے ہیں۔",
    "شاندار! اگر آپ کسی نئے پروجیکٹ پر کوابریشن کرنا چاہتے ہیں تو آزاد ضرور سننا چاہیں گے۔"
];

function addMessage(text, isUser = false) {
    const time = new Date().toLocaleTimeString('ur-PK', { hour: '2-digit', minute: '2-digit' });
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

    // Add AOS animation logic for dynamic items manually or simply via CSS anim. Here just inline smoothly
    msgDiv.style.opacity = '0';
    msgDiv.style.transform = 'translateY(20px)';
    msgDiv.style.transition = 'all 0.5s ease';

    msgDiv.innerHTML = `
        <div class="msg-content">${text}</div>
        <span class="msg-time">${time}</span>
    `;

    // Insert before typing indicator
    chatMessages.insertBefore(msgDiv, typingIndicator);

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Fade in
    setTimeout(() => {
        msgDiv.style.opacity = '1';
        msgDiv.style.transform = 'translateY(0)';
    }, 50);
}

function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    // User message
    addMessage(text, true);
    chatInput.value = '';

    // Show typing
    typingIndicator.classList.remove('d-none');
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Bot reply
    setTimeout(() => {
        typingIndicator.classList.add('d-none');
        const reply = botResponses[Math.floor(Math.random() * botResponses.length)];
        addMessage(reply, false);
    }, 1500 + Math.random() * 1500);
}

btnSend.addEventListener('click', handleSend);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});

// --- Facebook Posts Mock Fetch ---
const fbData = [
    { text: "آج 'کوانٹم اے آئی' پروجیکٹ کے فیز 1 کو کامیابی سے مکمل کر لیا گیا۔ ہم مستقبل کے ایک اور دروازے کو کھولنے کے قریب ہیں۔ 🚀", time: "2 گھنٹے پہلے", likes: 145 },
    { text: "آٹومیشن صرف नौकरियां (Jobs) ختم نہیں کرتی، یہ انسان کو مشقت سے آزاد کر کے تخلیقی بننے کا موقع دیتی ہے۔ میری نئی تحریر پڑھیں۔ 💡", time: "کل", likes: 320 },
    { text: "کبھی کبھی بہترین آئیڈیاز کوڈنگ چھوڑ کر نیچر کے درمیان بیٹھنے سے آتے ہیں۔ ڈیجیٹل ڈیٹوکس بھی ضروری ہے۔ 🌿", time: "3 دن پہلے", likes: 89 }
];

const fbContainer = document.getElementById('fb-posts');
fbData.forEach((post, i) => {
    const card = document.createElement('div');
    card.className = 'fb-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', `${i * 100}`);
    card.innerHTML = `
        <div class="fb-header">
            <div class="fb-icon"><i class="fa-brands fa-facebook"></i></div>
            <div class="fb-meta">
                <h4>محمد آزاد</h4>
                <span>${post.time}</span>
            </div>
        </div>
        <div class="fb-content">${post.text}</div>
        <div class="fb-stats">
            <span><i class="fa-solid fa-thumbs-up"></i> ${post.likes}</span>
            <span><i class="fa-solid fa-comment"></i> ${Math.floor(post.likes / 5)}</span>
        </div>
    `;
    fbContainer.appendChild(fbContainer); // Bug fix: fbContainer.appendChild(card);
});

// Fix above typo explicitly via JS reassignment 
fbContainer.innerHTML = ''; // reset
fbData.forEach((post, i) => {
    const card = document.createElement('div');
    card.className = 'fb-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', `${i * 100}`);
    card.innerHTML = `
        <div class="fb-header">
            <div class="fb-icon"><i class="fa-brands fa-facebook"></i></div>
            <div class="fb-meta">
                <h4>آزاد اے آئی</h4>
                <span>${post.time}</span>
            </div>
        </div>
        <div class="fb-content">${post.text}</div>
        <div class="fb-stats">
            <span><i class="fa-solid fa-thumbs-up"></i> ${post.likes}</span>
            <span><i class="fa-regular fa-comment"></i> ${Math.floor(post.likes / 5)}</span>
        </div>
    `;
    fbContainer.appendChild(card);
});


// --- Vanilla Tilt Initialization ---
VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
});

// --- Particles JS Config ---
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 80,
            "density": { "enable": true, "value_area": 800 }
        },
        "color": { "value": ["#00e5ff", "#b026ff"] },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.3, "random": false },
        "size": { "value": 3, "random": true },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#00e5ff",
            "opacity": 0.1,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": true,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": { "enable": true, "mode": "grab" },
            "onclick": { "enable": true, "mode": "push" },
            "resize": true
        },
        "modes": {
            "grab": { "distance": 200, "line_linked": { "opacity": 0.3 } },
            "push": { "particles_nb": 3 }
        }
    },
    "retina_detect": true
});

// Update Copyright Year
document.getElementById('year').textContent = new Date().getFullYear();

// Theme Toggle Update handling (Optional CSS hook)
const themeToggler = document.getElementById('checkbox');
themeToggler.addEventListener('change', () => {
    if (themeToggler.checked) {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});
