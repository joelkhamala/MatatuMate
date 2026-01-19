class CustomFooter extends HTMLElement {
    connectedCallback() {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Fredoka+One:wght@400&family=Fredoka:wght@300;400;500;600;700&family=Righteous&display=swap');
          
          footer {
            background: linear-gradient(135deg, #1f2937, #374151);
            color: white;
            padding: 3rem 2rem;
            text-align: center;
            margin-top: 4rem;
            border-top: 4px solid #2563eb;
            position: relative;
            overflow: hidden;
          }
          
          footer::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #e53e3e, #ff6b35, #ffd700, #38a169, #3182ce);
            animation: colorShift 3s ease-in-out infinite;
          }
          
          @keyframes colorShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          
          .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            text-align: left;
          }
          
          .footer-column h3 {
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            margin-bottom: 1rem;
            font-size: 1.25rem;
            color: #60a5fa;
          }
          
          .footer-links {
            display: flex;
            flex-direction: column;
            gap: 0.8rem;
          }
          
          .footer-links a {
            color: #d1d5db;
            text-decoration: none;
            font-family: 'Inter', sans-serif;
            font-weight: 400;
            transition: all 0.2s;
            padding: 0.3rem 0;
            border-radius: 5px;
            position: relative;
          }
          
          .footer-links a:hover {
            color: #60a5fa;
            transform: translateX(3px);
          }
          
          .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
          }
          
          .social-links a {
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: rgba(255,255,255,0.1);
            transition: all 0.3s;
            border: 1px solid rgba(255,255,255,0.2);
          }
          
          .social-links a:hover {
            transform: translateY(-2px);
            background: rgba(255,255,255,0.2);
            border-color: rgba(255,255,255,0.3);
          }
          
          .copyright {
            margin-top: 2rem;
            padding-top: 2rem;
            border-top: 1px solid rgba(255,255,255,0.1);
            font-size: 0.9rem;
            color: #9ca3af;
            font-family: 'Inter', sans-serif;
            font-weight: 400;
          }
          
          .kenya-flag {
            display: inline-block;
            margin: 0 0.5rem;
            font-size: 1.5rem;
          }
        </style>
        <footer>
          <div class="footer-content">
            <div class="footer-column">
              <h3>MATATU MATE</h3>
              <p>Njia rahisi zaidi ya kupanga viti vya matatu Kenya. Safari salama na urahisi.</p>
              <div class="social-links">
                <a href="#"><i data-feather="facebook"></i></a>
                <a href="#"><i data-feather="twitter"></i></a>
                <a href="#"><i data-feather="instagram"></i></a>
                <a href="#"><i data-feather="youtube"></i></a>
              </div>
            </div>
            <div class="footer-column">
              <h3>Viungo Vya Haraka</h3>
              <div class="footer-links">
                <a href="./index.html">Nyumbani</a>
                <a href="./bookings.html">Maagizo Yangu</a>
                <a href="./routes.html">Njia Maarufu</a>
                <a href="./about.html">Kuhusu Sisi</a>
                <a href="./login.html">Ingia</a>
                <a href="./signup.html">Jisajili</a>
              </div>
            </div>
            <div class="footer-column">
              <h3>Mawasiliano</h3>
              <div class="footer-links">
                <a href="tel:+254700123456"><i data-feather="phone"></i> +254 700 123 456</a>
                <a href="mailto:info@matatumate.com"><i data-feather="mail"></i> info@matatumate.com</a>
                <a href="#"><i data-feather="map-pin"></i> Nairobi, Kenya</a>
                <a href="#"><i data-feather="clock"></i> 24/7 Huduma</a>
              </div>
            </div>
            <div class="footer-column">
              <h3>Huduma</h3>
              <div class="footer-links">
                <a href="#">Usaidizi</a>
                <a href="#">Maswali ya Mara kwa Mara</a>
                <a href="#">Sheria na Masharti</a>
                <a href="#">Sera ya Faragha</a>
                <a href="#">Ripoti Tatizo</a>
              </div>
            </div>
          </div>
          <div class="copyright">
            <span class="kenya-flag">🇰🇪</span>
            &copy; ${new Date().getFullYear()} MatatuMate. Haki zote zimehifadhiwa.
            <span class="kenya-flag">🚌</span>
          </div>
        </footer>
      `;
      if (window.feather && this.shadowRoot) {
        window.feather.replace({
          class: '',
          width: 20,
          height: 20,
          'stroke-width': 2
        }, this.shadowRoot);
      }
    }
  }
  customElements.define('custom-footer', CustomFooter);