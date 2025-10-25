let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = cart.length;

const cartIcon = document.querySelector('.cart-icon');
const cartModalOverlay = document.querySelector('.cart-modal-overlay');
const authModalOverlay = document.querySelector('.auth-modal-overlay');
const modalClose = document.querySelectorAll('.modal-close');
const cartItemsContainer = document.querySelector('.cart-items');
const totalPrice = document.querySelector('.total-price');
const emptyCart = document.querySelector('.empty-cart');
const notification = document.querySelector('.notification');
const scrollTopBtn = document.querySelector('.scroll-top');
const heroBtn = document.querySelector('.hero-btn');
const userBtn = document.querySelector('.user-btn');
const burgerMenu = document.querySelector('.burger-menu');
const navMenu = document.querySelector('.nav-menu');

function showPreloader() {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
        <div class="preloader-spinner">
            <div class="spinner-dot"></div>
            <div class="spinner-dot"></div>
            <div class="spinner-dot"></div>
        </div>
    `;
    document.body.appendChild(preloader);
    
    const style = document.createElement('style');
    style.textContent = `
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            transition: opacity 0.5s;
        }
        .preloader-spinner {
            display: flex;
            gap: 10px;
        }
        .spinner-dot {
            width: 20px;
            height: 20px;
            background: white;
            border-radius: 50%;
            animation: bounce-preloader 1.4s infinite ease-in-out both;
        }
        .spinner-dot:nth-child(1) { animation-delay: -0.32s; }
        .spinner-dot:nth-child(2) { animation-delay: -0.16s; }
        @keyframes bounce-preloader {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.remove(), 500);
    }, 2000);
}

window.addEventListener('load', () => {
    showPreloader();
    updateCartCount();
    updateUserButton();
    animateHeroElements();
    animateFloatingIcons();
    createProgressBar();
    initTypingEffect();
});

function updateUserButton() {
    if (currentUser) {
        userBtn.textContent = `👤 ${currentUser.name}`;
        userBtn.style.background = 'rgba(255,255,255,0.3)';
    } else {
        userBtn.textContent = '👤 Войти';
    }
}

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});

userBtn.addEventListener('click', () => {
    authModalOverlay.classList.add('active');
    const modal = document.querySelector('.modal-auth');
    modal.style.animation = 'slideUpModal 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    
    if (currentUser) {
        showProfile();
    } else {
        showLoginForm();
    }
});

const modalStyle = document.createElement('style');
modalStyle.textContent = `
    @keyframes slideUpModal {
        from {
            transform: translateY(100%) scale(0.8);
            opacity: 0;
        }
        to {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(modalStyle);

function createProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
    document.body.appendChild(progressBar);
    
    const progressBarStyle = document.createElement('style');
    progressBarStyle.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: rgba(255,255,255,0.2);
            z-index: 9999;
        }
        .scroll-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #ff4757, #ffd700, #10b981);
            width: 0%;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(progressBarStyle);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.querySelector('.scroll-progress-bar').style.width = scrolled + '%';
    });
}

function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.opacity = '1';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 500);
}

let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            
            if (hero && scrolled < hero.offsetHeight) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
                hero.style.opacity = 1 - scrolled / 600;
            }
            
            document.querySelectorAll('.floating-icons .icon').forEach((icon, index) => {
                const speed = 0.3 + (index * 0.1);
                icon.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
            
            if (scrolled > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
            
            ticking = false;
        });
        ticking = true;
    }
});

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            animateCounter(entry.target);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statObserver.observe(stat);
});

function animateCounter(statItem) {
    const numberEl = statItem.querySelector('.stat-number');
    const target = parseInt(numberEl.getAttribute('data-target'));
    const duration = 2000;
    const frames = 60;
    let frame = 0;
    
    const timer = setInterval(() => {
        frame++;
        const progress = frame / frames;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const displayValue = Math.floor(easeOut * target);
        
        numberEl.textContent = displayValue;
        
        if (frame >= frames) {
            numberEl.textContent = target;
            numberEl.style.animation = 'numberPop 0.3s ease';
            clearInterval(timer);
        }
    }, duration / frames);
}

const counterStyle = document.createElement('style');
counterStyle.textContent = `
    @keyframes numberPop {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
`;
document.head.appendChild(counterStyle);

document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn-primary, .btn-add-cart {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

document.querySelectorAll('.btn-primary, .btn-add-cart').forEach(btn => {
    btn.addEventListener('click', createRipple);
});

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
        navbar.querySelector('.logo').style.fontSize = '1.5rem';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        navbar.querySelector('.logo').style.fontSize = '1.8rem';
    }
    
    if (currentScroll > lastScroll && currentScroll > 200) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

navbar.style.transition = 'all 0.3s ease';

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            }, idx * 150);
            cardObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card').forEach(card => {
    cardObserver.observe(card);
});

const switchToRegister = document.querySelector('.switch-to-register');
const switchToLogin = document.querySelector('.switch-to-login');

switchToRegister.addEventListener('click', (e) => {
    e.preventDefault();
    showRegisterForm();
});

switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    showLoginForm();
});

function showLoginForm() {
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.querySelector('.login-form').classList.add('active');
}

function showRegisterForm() {
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.querySelector('.register-form').classList.add('active');
}

function showProfile() {
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.querySelector('.user-profile').classList.add('active');
    document.querySelector('.profile-name').textContent = currentUser.name;
    document.querySelector('.profile-email').textContent = currentUser.email;
}

const registerForm = document.getElementById('registerForm');
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim().toLowerCase();
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
    
    if (password !== passwordConfirm) {
        shakeElement(document.getElementById('registerPasswordConfirm'));
        showNotification('❌ Пароли не совпадают!');
        return;
    }
    
    if (password.length < 6) {
        shakeElement(document.getElementById('registerPassword'));
        showNotification('❌ Пароль должен быть минимум 6 символов!');
        return;
    }
    
    if (users.find(user => user.email === email)) {
        shakeElement(document.getElementById('registerEmail'));
        showNotification('❌ Пользователь с таким email уже существует!');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password: btoa(password),
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = { id: newUser.id, name: newUser.name, email: newUser.email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showNotification('✅ Регистрация успешна!');
    createConfetti();
    
    registerForm.reset();
    updateUserButton();
    
    setTimeout(() => {
        authModalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }, 1500);
});

function shakeElement(element) {
    element.style.animation = 'shake 0.5s';
    setTimeout(() => element.style.animation = '', 500);
}

const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(shakeStyle);

const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email && u.password === btoa(password));
    
    if (!user) {
        shakeElement(loginForm);
        showNotification('❌ Неверный email или пароль!');
        return;
    }
    
    currentUser = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showNotification(`✅ Добро пожаловать, ${user.name}!`);
    
    loginForm.reset();
    updateUserButton();
    
    setTimeout(() => {
        authModalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }, 1500);
});

const logoutBtn = document.querySelector('.btn-logout');
logoutBtn.addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    showNotification('👋 До свидания!');
    updateUserButton();
    
    authModalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

function animateHeroElements() {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroBtnEl = document.querySelector('.hero-btn');
    
    setTimeout(() => {
        heroSubtitle.style.opacity = '1';
        heroSubtitle.style.transform = 'translateX(0)';
        heroSubtitle.style.transition = 'all 0.8s ease-out';
    }, 2500);
    
    setTimeout(() => {
        heroBtnEl.style.opacity = '1';
        heroBtnEl.style.transform = 'translateY(0)';
        heroBtnEl.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    }, 3000);
}

function animateFloatingIcons() {
    const icons = document.querySelectorAll('.floating-icons .icon');
    
    icons.forEach((icon, index) => {
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        icon.style.left = randomX + '%';
        icon.style.top = randomY + '%';
        
        function floatAround() {
            const newX = Math.random() * 100;
            const newY = Math.random() * 100;
            const duration = 3000 + Math.random() * 3000;
            
            icon.style.transition = `all ${duration}ms ease-in-out`;
            icon.style.left = newX + '%';
            icon.style.top = newY + '%';
            icon.style.transform = `rotate(${Math.random() * 360}deg) scale(${0.8 + Math.random() * 0.4})`;
            
            setTimeout(floatAround, duration);
        }
        
        setTimeout(floatAround, index * 800);
    });
}

document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (!currentUser) {
            showNotification('⚠️ Войдите в систему!');
            setTimeout(() => {
                authModalOverlay.classList.add('active');
            }, 500);
            return;
        }
        
        const card = e.target.closest('.product-card');
        const name = card.querySelector('.product-name').textContent;
        const price = parseInt(card.getAttribute('data-price'));
        
        createParticles(e.clientX, e.clientY);
        addToCart(name, price);
        animateCartIcon();
        showNotification('✅ Товар добавлен!');
    });
});

function addToCart(name, price) {
    cart.push({ name, price, userId: currentUser.id });
    cartCount++;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
}

function updateCartCount() {
    document.querySelector('.cart-count').textContent = cartCount;
}

function createParticles(x, y) {
    const colors = ['#667eea', '#764ba2', '#ff4757', '#10b981'];
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 100 + Math.random() * 150;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        }).onfinish = () => particle.remove();
    }
}

function animateCartIcon() {
    cartIcon.style.animation = 'none';
    setTimeout(() => {
        cartIcon.style.animation = 'bounce 0.6s';
    }, 10);
}

function showNotification(message) {
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

cartIcon.addEventListener('click', () => {
    if (!currentUser) {
        showNotification('⚠️ Войдите в систему!');
        return;
    }
    
    cartModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateCartModal();
});

modalClose.forEach(btn => {
    btn.addEventListener('click', () => {
        cartModalOverlay.classList.remove('active');
        authModalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

cartModalOverlay.addEventListener('click', (e) => {
    if (e.target === cartModalOverlay) {
        cartModalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

authModalOverlay.addEventListener('click', (e) => {
    if (e.target === authModalOverlay) {
        authModalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

function updateCartModal() {
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartItemsContainer.innerHTML = '';
        totalPrice.textContent = '0'
    } else {
        emptyCart.style.display = 'none';
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item" style="opacity: 0; animation: slideInRight 0.4s forwards; animation-delay: ${index * 0.1}s;">
                <div>
                    <strong>${item.name}</strong>
                    <div style="color: #667eea; font-weight: bold;">${item.price}$</div>
                </div>
                <button onclick="removeFromCart(${index})" 
                        style="background: #ff4757; color: white; border: none; padding: 8px 12px; 
                               border-radius: 8px; cursor: pointer; transition: all 0.3s; font-size: 1.2rem;"
                        onmouseover="this.style.transform='scale(1.2) rotate(90deg)'"
                        onmouseout="this.style.transform='scale(1)'">×</button>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        animatePrice(totalPrice, total);
    }
}

function animatePrice(element, newPrice) {
    const oldPrice = parseInt(element.textContent) || 0;
    const duration = 500;
    const frames = 30;
    const increment = (newPrice - oldPrice) / frames;
    let current = oldPrice;
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = Math.round(current) 
        
        if (current >= newPrice || current <= 0) {
            element.textContent = newPrice + 
            clearInterval(timer);
        }
    }, duration / frames);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    cartCount--;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
    showNotification('🗑️ Удалено');
}

function smoothScroll(target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        smoothScroll(targetSection);
        
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            burgerMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

heroBtn.addEventListener('click', () => {
    smoothScroll(document.querySelector('#products'));
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const btn = contactForm.querySelector('.btn-primary');
    const originalText = btn.textContent;
    
    btn.textContent = '⏳ Отправка...';
    btn.disabled = true;
    
    setTimeout(() => {
        showNotification('✅ Сообщение отправлено!');
        contactForm.reset();
        btn.textContent = originalText;
        btn.disabled = false;
        createConfetti();
    }, 2000);
});

function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#ff4757', '#10b981', '#fbbf24'];
    
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            
            document.body.appendChild(confetti);
            
            confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => confetti.remove();
        }, i * 30);
    }
}

const checkoutBtn = document.querySelector('.btn-checkout');
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('⚠️ Корзина пуста!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    
    showNotification(`🎉 Заказ на ${total}$ оформлен!`);
    createConfetti();
    
    cart = [];
    cartCount = 0;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
    
    setTimeout(() => {
        cartModalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }, 2000);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        cartModalOverlay.classList.remove('active');
        authModalOverlay.classList.remove('active');
        navMenu.classList.remove('active');
        burgerMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!navMenu.contains(e.target) && !burgerMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            burgerMenu.classList.remove('active');
            if (!cartModalOverlay.classList.contains('active') && 
                !authModalOverlay.classList.contains('active')) {
                document.body.style.overflow = 'auto';
            }
        }
    }
});

function updateFloatingIcons() {
    const icons = document.querySelectorAll('.floating-icons .icon');
    if (window.innerWidth < 768) {
        icons.forEach(icon => {
            icon.style.fontSize = '2rem';
        });
    } else {
        icons.forEach(icon => {
            icon.style.fontSize = '3rem';
        });
    }
}

window.addEventListener('resize', updateFloatingIcons);
updateFloatingIcons();

const slideStyle = document.createElement('style');
slideStyle.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(slideStyle);