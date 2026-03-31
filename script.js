// ── DOM Elements ──
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const contactForm = document.getElementById('contactForm');
const profileBtn = document.getElementById('profileBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
const logoutBtn = document.getElementById('logoutBtn');

// ── Initialize ──
window.addEventListener('load', () => {
  body.classList.add('loaded');
  initTheme();
  simulateLogin();
});

// ── Initialize Theme ──
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    body.classList.add('light-mode');
    updateThemeIcon();
  }
}

// ── Theme Toggle (Dark/Light Mode) ──
themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  updateThemeIcon();
});

function updateThemeIcon() {
  const icon = themeToggle.querySelector('i');
  if (body.classList.contains('light-mode')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
}

// ── Hamburger Menu Toggle ──
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// ── Profile Dropdown Toggle ──
profileBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  dropdownMenu.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!profileBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.remove('show');
  }
});

// ── Logout Functionality ──
if (logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
}

// ── Login/Logout Functions ──
function login() {
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('username', 'Firstyearstudent');
  localStorage.setItem('email', 'firstyearstudent@example.com');
  simulateLogin();
  showNotification('Welcome back, Firstyearstudent!', 'success');
  dropdownMenu.classList.remove('show');
}

function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
  localStorage.removeItem('email');
  simulateLogin();
  showNotification('You have been logged out successfully!', 'success');
  dropdownMenu.classList.remove('show');
}

// ── Simulate Login State ──
function simulateLogin() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const username = localStorage.getItem('username') || 'Firstyearstudent';
  const email = localStorage.getItem('email') || 'firstyearstudent@example.com';
  
  const usernameEl = document.querySelector('.username');
  const emailEl = document.querySelector('.email');
  
  if (usernameEl) usernameEl.textContent = username;
  if (emailEl) emailEl.textContent = email;
  
  if (isLoggedIn) {
    profileBtn.innerHTML = '<i class="fas fa-user-circle"></i>';
    profileBtn.title = 'Profile';
  } else {
    profileBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i>';
    profileBtn.title = 'Login';
  }
}

// ── Profile Button Click to Login ──
profileBtn.addEventListener('dblclick', () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    login();
  }
});

// ── Smooth Scrolling for Navigation Links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Active Navigation Link Highlight ──
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

// ── Navbar Background on Scroll ──
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(15, 15, 26, 0.95)';
  } else {
    navbar.style.background = 'rgba(15, 15, 26, 0.85)';
  }
});

// ── Form Submission Handler ──
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    if (name === '' || email === '' || subject === '' || message === '') {
      showNotification('Please fill out all fields!', 'error');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showNotification('Please enter a valid email address!', 'error');
      return;
    }

    // Success message
    showNotification(`Thanks ${name}! Your message has been sent successfully. I'll get back to you soon!`, 'success');

    // Clear form
    contactForm.reset();
  });
}

// ── Notification System ──
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
    <span>${message}</span>
  `;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);

  // Remove after 4 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 4000);
}

// ── Scroll Animation - Fade In Elements ──
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in, .project-card, .stat-card').forEach(el => {
  observer.observe(el);
});

// ── Stagger Animation for Cards ──
document.querySelectorAll('.project-card').forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
});

document.querySelectorAll('.stat-card').forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
});

// ── Parallax Effect on Hero ──
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const scrollPosition = window.pageYOffset;
    hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
  }
});

// ── Counter Animation for Stats ──
function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Trigger counter animation when stat cards are visible
const statObserver = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const h3 = entry.target.querySelector('h3');
      const text = h3.textContent;
      const number = parseInt(text);

      if (!isNaN(number)) {
        animateCounter(h3, number);
      }

      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
  statObserver.observe(card);
});

// ── Ripple Effect on Buttons ──
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// ── Keyboard Navigation ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    dropdownMenu.classList.remove('show');
  }
});

// ── Scroll to Top Button ──
function createScrollToTopButton() {
  const button = document.createElement('button');
  button.innerHTML = '<i class="fas fa-arrow-up"></i>';
  button.className = 'scroll-to-top';
  button.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(button);

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      button.classList.add('show');
    } else {
      button.classList.remove('show');
    }
  });

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

createScrollToTopButton();

// ── Add Progress Bar ──
function createProgressBar() {
  const progressBar = document.createElement('div');
  progressBar.className = 'progress-bar';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });
}

createProgressBar();

// ── Add Loading State to Buttons ──
document.querySelectorAll('form button').forEach(button => {
  button.addEventListener('click', function () {
    if (this.type === 'submit') {
      const originalText = this.innerHTML;
      this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      this.disabled = true;

      setTimeout(() => {
        this.innerHTML = originalText;
        this.disabled = false;
      }, 2000);
    }
  });
});

// ── Mobile Responsive Menu Close on Resize ──
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  }
});

// ── Accessibility: Focus Visible ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// ── Add Keyboard Navigation for Dropdown ──
profileBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    dropdownMenu.classList.toggle('show');
  }
});

// ── Close Dropdown on Escape ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    dropdownMenu.classList.remove('show');
  }
});

// ── Add Hover Effect for Desktop (Dropdown) ──
if (window.innerWidth > 768) {
  const profileDropdown = document.querySelector('.profile-dropdown');
  
  if (profileDropdown) {
    profileDropdown.addEventListener('mouseenter', () => {
      dropdownMenu.classList.add('show');
    });

    profileDropdown.addEventListener('mouseleave', () => {
      dropdownMenu.classList.remove('show');
    });
  }
}

// ── Console Welcome Message ──
console.log('%c╔════════════════════════════════════════╗', 'color: #6c63ff; font-weight: bold;');
console.log('%c║  Welcome to My - Portfolio  ║', 'color: #6c63ff; font-weight: bold;');
console.log('%c╚════════════════════════════════════════╝', 'color: #6c63ff; font-weight: bold;');
console.log('%cIT Student | Linux Enthusiast | Developer', 'color: #9e9e9e; font-size: 12px;');
console.log('%c', 'color: #6c63ff;');
console.log('%cGitHub: https://github.com/KrishnaHarry208', 'color: #6c63ff; font-size: 12px;');
console.log('%cFeel free to explore the code and reach out!', 'color: #6c63ff; font-size: 12px;');

// ── Debounce Function ──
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

// ── Add Animation to Section Titles ──
document.querySelectorAll('.section-title').forEach(title => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.8s ease-out';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(title);
});

console.log('%cScript loaded successfully! 🚀', 'color: #6c63ff; font-weight: bold; font-size: 14px;');