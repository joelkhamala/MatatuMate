class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        
        :host {
          --primary-gradient: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
          --secondary-gradient: linear-gradient(135deg, rgba(37,99,235,0.9), rgba(124,58,237,0.9));
          --glass-bg: rgba(255,255,255,0.08);
          --glass-border: rgba(255,255,255,0.12);
          --text-primary: #1f2937;
          --text-light: #f8fafc;
          --accent-color: #f59e0b;
        }
        
        .topbar {
          background: linear-gradient(90deg, #f8fafc 0%, #f1f5f9 100%);
          border-bottom: 1px solid #e2e8f0;
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(10px);
        }
        
        .topwrap {
          max-width: 1400px;
          margin: 0 auto;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
        }
        
        .search {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1;
          max-width: 400px;
        }
        
        .search-container {
          position: relative;
          flex: 1;
        }
        
        .search input {
          padding: 0.75rem 1rem 0.75rem 2.5rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          width: 100%;
          background: white;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 2px 4px rgba(0,0,0,0.04);
        }
        
        .search input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
          transform: translateY(-1px);
        }
        
        .search-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
        }
        
        .search button {
          background: var(--primary-gradient);
          border: none;
          border-radius: 10px;
          padding: 0.6rem 1rem;
          cursor: pointer;
          color: white;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(37, 99, 235, 0.2);
        }
        
        .search button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
        }
        
        .brand {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          flex: 0 0 auto;
          min-width: 180px;
        }
        
        .brand a {
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .brand-logo {
          width: 32px;
          height: 32px;
          background: var(--primary-gradient);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 900;
          font-size: 1.2rem;
        }
        
        .brand-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 900;
          font-size: 1.8rem;
          background: linear-gradient(135deg, #1e40af, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: 0.5px;
        }
        
        .social {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1;
          justify-content: flex-end;
        }
        
        .iconbtn {
          color: #475569;
          background: white;
          border: 2px solid #e2e8f0;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          transition: all 0.3s ease;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        
        .iconbtn:hover {
          transform: translateY(-2px);
          border-color: #3b82f6;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
        }
        
        @media (max-width: 992px) {
          .search { display: none; }
          .social { display: none; }
          .topwrap { padding: 0 1rem; }
        }

        nav.primary {
          background: radial-gradient(1200px 200px at 50% -80%, rgba(59,130,246,0.4), rgba(124,58,237,0.4) 60%, transparent 70%), 
                     linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
          position: relative;
          overflow: hidden;
        }
        
        nav.primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent);
        }
        
        .bar {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.8rem 2rem;
          position: relative;
        }
        
        .links {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1 1 auto;
          gap: 0.5rem;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          padding: 8px;
          border-radius: 16px;
          backdrop-filter: blur(12px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }
        
        .links a {
          color: #e2e8f0;
          text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          padding: 0.6rem 1.2rem;
          border-radius: 12px;
          outline: none;
          letter-spacing: 0.02em;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .links a::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          transition: left 0.5s;
        }
        
        .links a:hover::before {
          left: 100%;
        }
        
        .links a:focus-visible {
          box-shadow: 0 0 0 3px rgba(59,130,246,0.6);
        }
        
        .links a:hover, .links a.active {
          background: var(--secondary-gradient);
          color: #fff;
          transform: translateY(-1px);
          box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
        }
        
        .contact {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 1.5rem;
          flex: 0 0 auto;
          min-width: 240px;
        }
        
        .contact a {
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          padding: 0.5rem 1rem;
          border-radius: 10px;
          transition: all 0.3s ease;
        }
        
        .contact a:hover {
          background: rgba(255,255,255,0.1);
          transform: translateY(-1px);
        }

        .hamburger {
          display: none;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: white;
          font-size: 1.5rem;
          width: 48px;
          height: 48px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(12px);
        }
        
        .hamburger:hover {
          background: var(--secondary-gradient);
          transform: scale(1.05);
        }
        
        .collapse { display: flex; }
        /* Ensure mobile overlay is hidden by default on large screens */
        .mobile { display: none; }
        .hamburger { display: none; }
        
        @media (max-width: 992px) {
          .collapse { display: none; }
          /* Hide desktop nav elements on mobile */
          .links { display: none; }
          .contact { display: none; }
          .hamburger { display: flex; align-items: center; justify-content: center; }
          .bar { padding: 0.8rem 1rem; }
          
          .mobile {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.5);
            backdrop-filter: blur(8px);
            z-index: 10000;
          }
          
          .mobile.open { display: flex; }
          
          .mobile-panel {
            background: linear-gradient(180deg, #1e40af 0%, #7c3aed 100%);
            width: 85%;
            max-width: 320px;
            height: 100%;
            margin-left: auto;
            padding: 2rem 1.5rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            box-shadow: -8px 0 32px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease-out;
          }
          
          @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
          
          .mobile-panel a {
            color: white;
            padding: 1rem 1.25rem;
            border-radius: 12px;
            text-decoration: none;
            font-family: 'Inter', sans-serif;
            font-weight: 600;
            transition: all 0.3s ease;
            border: 1px solid rgba(255,255,255,0.1);
          }
          
          .mobile-panel a:hover {
            background: rgba(255,255,255,0.15);
            transform: translateX(8px);
          }
          
          .mobile-contact {
            margin-top: 2rem;
            padding-top: 2rem;
            border-top: 1px solid rgba(255,255,255,0.2);
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
        }

        .auth {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .auth-buttons {
          display: flex;
          gap: 0.75rem;
        }
        
        .login-btn, .signup-btn {
          background: rgba(255,255,255,0.15);
          color: white;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 10px;
          padding: 0.6rem 1.2rem;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        
        .login-btn:hover {
          background: rgba(255,255,255,0.25);
          transform: translateY(-1px);
        }
        
        .signup-btn {
          background: var(--primary-gradient);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }
        
        .signup-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
        }
        
        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--primary-gradient);
          border: 2px solid rgba(255,255,255,0.3);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        
        .user-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: white;
          font-family: 'Inter', sans-serif;
        }
        
        .logout-btn {
          background: rgba(239,68,68,0.2);
          color: #fecaca;
          border: 1px solid rgba(239,68,68,0.3);
          border-radius: 8px;
          padding: 0.5rem 1rem;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .logout-btn:hover {
          background: rgba(239,68,68,0.3);
          transform: translateY(-1px);
        }
      </style>
      
      <div class="topbar">
        <div class="topwrap">
          <div class="search">
            <div class="search-container">
              <div class="search-icon">
                <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                </svg>
              </div>
              <input type="text" placeholder="Tafuta njia, maeneo, au huduma..." aria-label="Search" />
            </div>
            <button aria-label="Search">
              Tafuta
            </button>
          </div>
          
          <div class="brand">
            <a href="./index.html">
              <div class="brand-logo">M</div>
              <div class="brand-title">MATATU MATE</div>
            </a>
          </div>
          
          <div class="social">
            <a href="#" class="iconbtn" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </a>
            <a href="#" class="iconbtn" aria-label="Twitter">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z"/>
              </svg>
            </a>
            <a href="#" class="iconbtn" aria-label="Instagram">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.282.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <nav class="primary">
        <div class="bar">
          <button class="hamburger" id="menuToggle" aria-label="Toggle navigation">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 12h18M3 6h18M3 18h18"/>
            </svg>
          </button>
          
          <div class="links">
            <a href="./index.html">🏠 Nyumbani</a>
            <a href="./routes.html">🗺️ Njia</a>
            <a href="./journey-planner.html">🧭 Panga Safari</a>
            <a href="./tracking.html">📍 Fuatilia</a>
            <a href="./safety.html">🛡️ Usalama</a>
            <a href="./loyalty.html">⭐ Alama</a>
            <a href="./analytics.html">📊 Uchambuzi</a>
            <a href="./fleet-dashboard.html">🚌 Dashibodi</a>
            <a href="./bookings.html">🧾 Maagizo</a>
            <a href="./about.html">ℹ️ Kuhusu</a>
          </div>
          
          <div class="contact" id="desktopProfile">
            <!-- Dynamic content will be inserted here -->
          </div>
        </div>
        
        <div class="mobile" id="mobileMenu">
          <div class="mobile-panel">
            <a href="./index.html">🏠 Nyumbani</a>
            <a href="./routes.html">🗺️ Njia</a>
            <a href="./journey-planner.html">🧭 Panga Safari</a>
            <a href="./tracking.html">📍 Fuatilia</a>
            <a href="./safety.html">🛡️ Usalama</a>
            <a href="./loyalty.html">⭐ Alama</a>
            <a href="./analytics.html">📊 Uchambuzi</a>
            <a href="./fleet-dashboard.html">🚌 Dashibodi</a>
            <a href="./bookings.html">🧾 Maagizo</a>
            <a href="./about.html">ℹ️ Kuhusu</a>
            <div class="mobile-contact" id="mobileProfile"></div>
          </div>
        </div>
      </nav>
    `;

    // Initialize Feather icons
    if (window.feather && this.shadowRoot) {
      window.feather.replace({ class: '', width: 20, height: 20, 'stroke-width': 2 }, this.shadowRoot);
    }

    this.initializeInteractions();
    this.updateAuthState();
    this.setActiveLink();
  }
  
  initializeInteractions() {
    const menuToggle = this.shadowRoot.getElementById('menuToggle');
    const mobileMenu = this.shadowRoot.getElementById('mobileMenu');
    
    if (menuToggle && mobileMenu) {
      menuToggle.setAttribute('aria-expanded', 'false');
      
      menuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        
        // Update hamburger icon
        const icon = menuToggle.querySelector('svg');
        if (icon) {
          if (isOpen) {
            icon.innerHTML = '<path d="M18 6L6 18M6 6l12 12"/>';
          } else {
            icon.innerHTML = '<path d="M3 12h18M3 6h18M3 18h18"/>';
          }
        }
      });
      
      // Close menu when clicking outside
      mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
          this.closeMobileMenu(menuToggle, mobileMenu);
        }
      });
      
      // Close on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
          this.closeMobileMenu(menuToggle, mobileMenu);
        }
      });
      
      // Close when selecting a link
      const mobileLinks = this.shadowRoot.querySelectorAll('.mobile-panel a');
      mobileLinks.forEach(a => a.addEventListener('click', () => {
        this.closeMobileMenu(menuToggle, mobileMenu);
      }));
    }
    
    // Add search functionality
    const searchInput = this.shadowRoot.querySelector('.search input');
    const searchButton = this.shadowRoot.querySelector('.search button');
    
    if (searchInput && searchButton) {
      const performSearch = () => {
        const query = searchInput.value.trim();
        if (query) {
          // Implement search functionality here
          console.log('Searching for:', query);
        }
      };
      
      searchButton.addEventListener('click', performSearch);
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
      });
    }
  }
  
  closeMobileMenu(menuToggle, mobileMenu) {
    mobileMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    
    // Reset hamburger icon
    const icon = menuToggle.querySelector('svg');
    if (icon) {
      icon.innerHTML = '<path d="M3 12h18M3 6h18M3 18h18"/>';
    }
    
    menuToggle.focus();
  }
  
  updateAuthState() {
    const desktopProfile = this.shadowRoot.getElementById('desktopProfile');
    const mobileProfile = this.shadowRoot.getElementById('mobileProfile');
    if (!desktopProfile || !mobileProfile) return;
    
    const user = this.getCurrentUser();

    if (user) {
      const userBlock = `
        <div class="user-info">
          <div class="avatar">${user.name.charAt(0).toUpperCase()}</div>
          <span>${user.name}</span>
          <button class="logout-btn" id="logoutBtn">Toka</button>
        </div>
      `;
      desktopProfile.innerHTML = userBlock;
      mobileProfile.innerHTML = userBlock;
      
      const logoutBtns = this.shadowRoot.querySelectorAll('#logoutBtn');
      logoutBtns.forEach(btn => btn.addEventListener('click', () => this.logout()));
    } else {
      const authBlock = `
        <div class="auth-buttons">
          <a href="./login.html" class="login-btn">Ingia</a>
          <a href="./signup.html" class="signup-btn">Jisajili</a>
        </div>
      `;
      desktopProfile.innerHTML = authBlock;
      mobileProfile.innerHTML = authBlock;
    }

    // Refresh icons
    if (window.feather && this.shadowRoot) {
      window.feather.replace({ class: '', width: 18, height: 18, 'stroke-width': 2 }, this.shadowRoot);
    }
  }
  
  setActiveLink() {
    const links = this.shadowRoot.querySelectorAll('.links a, .mobile-panel a');
    const currentPath = window.location.pathname;
    
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href && currentPath.includes(href.replace('./', ''))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
  
  getCurrentUser() {
    try {
      const userData = localStorage.getItem('matatumate_user');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error reading user data:', error);
      return null;
    }
  }
  
  logout() {
    localStorage.removeItem('matatumate_user');
    this.updateAuthState();
    window.location.href = './index.html';
  }
}

customElements.define('custom-navbar', CustomNavbar);