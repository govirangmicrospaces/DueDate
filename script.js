/**
 * Pregnancy Due Date Calculator
 * Self-explanatory interface for expectant parents
 * Supports multiple calculation methods with dark/light themes
 */

class PregnancyCalculator {
  constructor() {
    this.init();
    this.bindEvents();
    this.loadTheme();
  }

  /**
   * Initialize the calculator
   */
  init() {
    this.facetedNav = document.querySelector('.faceted-nav');
    this.cardGrid = document.querySelector('.card-grid');
    this.resultsSection = document.getElementById('results');
    this.resultsContent = document.getElementById('results-content');
    this.themeToggle = document.querySelector('.theme-toggle');
    
    // Performance timing
    this.startTime = performance.now();
    
    // Set initial active states
    this.setActiveFilter('lmp');
  }

  /**
   * Bind event listeners with performance optimization
   */
  bindEvents() {
    // Faceted navigation with immediate feedback (<100ms)
    this.facetedNav.addEventListener('click', (e) => {
      const startTime = performance.now();
      const navItem = e.target.closest('.faceted-nav__item');
      
      if (navItem) {
        const filter = navItem.dataset.filter;
        this.setActiveFilter(filter);
        
        // Log performance for 100ms budget
        const endTime = performance.now();
        console.log(`Navigation feedback: ${(endTime - startTime).toFixed(2)}ms`);
      }
    });

    // Form submissions with loading states
    document.getElementById('lmp-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleLMPCalculation();
    });

    document.getElementById('conception-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleConceptionCalculation();
    });

    document.getElementById('ivf-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleIVFCalculation();
    });

    document.getElementById('ultrasound-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleUltrasoundCalculation();
    });

    // Theme toggle
    this.themeToggle.addEventListener('click', () => {
      this.toggleTheme();
    });

    // Real-time input feedback
    this.addInputFeedback();
  }

  /**
   * Set active filter with smooth transitions (<1s budget)
   */
  setActiveFilter(filter) {
    const startTime = performance.now();
    
    // Update navigation
    document.querySelectorAll('.faceted-nav__item').forEach(item => {
      item.classList.remove('faceted-nav__item--active');
      if (item.dataset.filter === filter) {
        item.classList.add('faceted-nav__item--active');
      }
    });

    // Update cards
    document.querySelectorAll('.card').forEach(card => {
      card.classList.remove('card--active');
      if (card.dataset.category === filter) {
        card.classList.add('card--active');
      }
    });

    // Clear results
    this.clearResults();
    
    // Log performance for 1s navigation budget
    const endTime = performance.now();
    console.log(`Navigation transition: ${(endTime - startTime).toFixed(2)}ms`);
  }

  /**
   * Add real-time input feedback (<100ms)
   */
  addInputFeedback() {
    const inputs = document.querySelectorAll('input, select');
    
    inputs.forEach(input => {
      input.addEventListener('input', (e) => {
        const startTime = performance.now();
        
        // Immediate visual feedback
        if (e.target.value) {
          e.target.style.borderColor = 'var(--primary-color)';
        } else {
          e.target.style.borderColor = 'var(--border-color)';
        }
        
        // Performance logging
        const endTime = performance.now();
        if (endTime - startTime > 100) {
          console.warn(`Input feedback exceeded 100ms budget: ${(endTime - startTime).toFixed(2)}ms`);
        }
      });
    });
  }

  /**
   * Handle LMP calculation
   */
  async handleLMPCalculation() {
    const startTime = performance.now();
    
    try {
      const lmpDate = new Date(document.getElementById('lmp-date').value);
      const cycleLength = parseInt(document.getElementById('cycle-length').value);
      
      if (!lmpDate || isNaN(lmpDate.getTime())) {
        throw new Error('Please enter a valid date for your last menstrual period');
      }
      
      this.showLoadingState();
      
      // Simulate processing delay for demonstration
      await this.delay(500);
      
      const results = this.calculateFromLMP(lmpDate, cycleLength);
      this.displayResults(results, 'LMP');
      
    } catch (error) {
      this.showError(error.message);
    }
    
    // Log performance for operation budget
    const endTime = performance.now();
    console.log(`LMP calculation: ${(endTime - startTime).toFixed(2)}ms`);
  }

  /**
   * Handle conception date calculation
   */
  async handleConceptionCalculation() {
    const startTime = performance.now();
    
    try {
      const conceptionDate = new Date(document.getElementById('conception-date').value);
      
      if (!conceptionDate || isNaN(conceptionDate.getTime())) {
        throw new Error('Please enter a valid conception date');
      }
      
      this.showLoadingState();
      await this.delay(500);
      
      const results = this.calculateFromConception(conceptionDate);
      this.displayResults(results, 'Conception');
      
    } catch (error) {
      this.showError(error.message);
    }
    
    const endTime = performance.now();
    console.log(`Conception calculation: ${(endTime - startTime).toFixed(2)}ms`);
  }

  /**
   * Handle IVF calculation
   */
  async handleIVFCalculation() {
    const startTime = performance.now();
    
    try {
      const transferDate = new Date(document.getElementById('transfer-date').value);
      const transferDay = parseInt(document.getElementById('transfer-day').value);
      
      if (!transferDate || isNaN(transferDate.getTime())) {
        throw new Error('Please enter a valid transfer date');
      }
      
      this.showLoadingState();
      await this.delay(500);
      
      const results = this.calculateFromIVF(transferDate, transferDay);
      this.displayResults(results, 'IVF');
      
    } catch (error) {
      this.showError(error.message);
    }
    
    const endTime = performance.now();
    console.log(`IVF calculation: ${(endTime - startTime).toFixed(2)}ms`);
  }

  /**
   * Handle ultrasound calculation
   */
  async handleUltrasoundCalculation() {
    const startTime = performance.now();
    
    try {
      const ultrasoundDate = new Date(document.getElementById('ultrasound-date').value);
      const gestationalWeeks = parseInt(document.getElementById('gestational-weeks').value);
      
      if (!ultrasoundDate || isNaN(ultrasoundDate.getTime())) {
        throw new Error('Please enter a valid ultrasound date');
      }
      
      if (!gestationalWeeks || gestationalWeeks < 4 || gestationalWeeks > 42) {
        throw new Error('Please enter a valid gestational age (4-42 weeks)');
      }
      
      this.showLoadingState();
      await this.delay(500);
      
      const results = this.calculateFromUltrasound(ultrasoundDate, gestationalWeeks);
      this.displayResults(results, 'Ultrasound');
      
    } catch (error) {
      this.showError(error.message);
    }
    
    const endTime = performance.now();
    console.log(`Ultrasound calculation: ${(endTime - startTime).toFixed(2)}ms`);
  }

  /**
   * Calculate due date from LMP
   */
  calculateFromLMP(lmpDate, cycleLength = 28) {
    // Add 280 days from LMP, adjusted for cycle length
    const cycleDiff = cycleLength - 28;
    const dueDate = new Date(lmpDate);
    dueDate.setDate(dueDate.getDate() + 280 + cycleDiff);
    
    const today = new Date();
    const conceptionDate = new Date(lmpDate);
    conceptionDate.setDate(conceptionDate.getDate() + 14 + cycleDiff);
    
    return this.generateResults(dueDate, conceptionDate, today);
  }

  /**
   * Calculate due date from conception
   */
  calculateFromConception(conceptionDate) {
    // Add 266 days from conception
    const dueDate = new Date(conceptionDate);
    dueDate.setDate(dueDate.getDate() + 266);
    
    const today = new Date();
    
    return this.generateResults(dueDate, conceptionDate, today);
  }

  /**
   * Calculate due date from IVF transfer
   */
  calculateFromIVF(transferDate, transferDay) {
    // Calculate based on transfer day
    const daysToAdd = transferDay === 3 ? 263 : 261;
    const dueDate = new Date(transferDate);
    dueDate.setDate(dueDate.getDate() + daysToAdd);
    
    // Estimate conception date
    const conceptionDate = new Date(transferDate);
    conceptionDate.setDate(conceptionDate.getDate() - transferDay);
    
    const today = new Date();
    
    return this.generateResults(dueDate, conceptionDate, today);
  }

  /**
   * Calculate due date from ultrasound
   */
  calculateFromUltrasound(ultrasoundDate, gestationalWeeks) {
    // Calculate due date: ultrasound date + (40 - gestational weeks) * 7 days
    const remainingWeeks = 40 - gestationalWeeks;
    const dueDate = new Date(ultrasoundDate);
    dueDate.setDate(dueDate.getDate() + (remainingWeeks * 7));
    
    // Estimate conception date: ultrasound date - (gestational weeks - 2) * 7 days
    const conceptionDate = new Date(ultrasoundDate);
    conceptionDate.setDate(conceptionDate.getDate() - ((gestationalWeeks - 2) * 7));
    
    const today = new Date();
    
    return this.generateResults(dueDate, conceptionDate, today);
  }

  /**
   * Generate comprehensive results
   */
  generateResults(dueDate, conceptionDate, today) {
    // Calculate current gestational age
    const daysSinceConception = Math.floor((today - conceptionDate) / (1000 * 60 * 60 * 24));
    const gestationalWeeks = Math.floor((daysSinceConception + 14) / 7);
    const gestationalDays = (daysSinceConception + 14) % 7;
    
    // Calculate days until due date
    const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    
    // Calculate trimester
    let trimester;
    if (gestationalWeeks <= 12) {
      trimester = 'First Trimester';
    } else if (gestationalWeeks <= 27) {
      trimester = 'Second Trimester';
    } else {
      trimester = 'Third Trimester';
    }
    
    // Progress percentage
    const progressPercentage = Math.max(0, Math.min(100, (gestationalWeeks / 40) * 100));
    
    return {
      dueDate,
      conceptionDate,
      currentDate: today,
      gestationalWeeks,
      gestationalDays,
      daysUntilDue,
      trimester,
      progressPercentage,
      isOverdue: daysUntilDue < 0
    };
  }

  /**
   * Display calculation results with timeline
   */
  displayResults(results, method) {
    const { 
      dueDate, 
      conceptionDate, 
      gestationalWeeks, 
      gestationalDays, 
      daysUntilDue, 
      trimester, 
      progressPercentage,
      isOverdue 
    } = results;

    const timelineHTML = `
      <div class="results__timeline">
        <div class="timeline-item">
          <svg class="icon__feathericons timeline-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
          <div class="timeline-item__content">
            <h3>Estimated Due Date</h3>
            <p><strong>${this.formatDate(dueDate)}</strong></p>
            <p class="timeline-item__date">
              ${isOverdue ? 
                `Your baby is ${Math.abs(daysUntilDue)} days overdue` : 
                `${daysUntilDue} days to go`
              }
            </p>
          </div>
        </div>

        <div class="progress-bar">
          <div class="progress-bar__fill" style="width: ${progressPercentage}%"></div>
        </div>

        <div class="timeline-item">
          <svg class="icon__feathericons timeline-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <div class="timeline-item__content">
            <h3>Current Gestational Age</h3>
            <p><strong>${gestationalWeeks} weeks and ${gestationalDays} days</strong></p>
            <p class="timeline-item__date">${trimester}</p>
          </div>
        </div>

        <div class="timeline-item">
          <svg class="icon__feathericons timeline-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"/>
          </svg>
          <div class="timeline-item__content">
            <h3>Estimated Conception</h3>
            <p><strong>${this.formatDate(conceptionDate)}</strong></p>
            <p class="timeline-item__date">Based on ${method} calculation</p>
          </div>
        </div>

        <div class="timeline-item">
          <svg class="icon__feathericons timeline-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
          <div class="timeline-item__content">
            <h3>Pregnancy Progress</h3>
            <p><strong>${Math.round(progressPercentage)}% complete</strong></p>
            <p class="timeline-item__date">Journey through pregnancy</p>
          </div>
        </div>
      </div>
    `;

    this.resultsContent.innerHTML = timelineHTML;
    this.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Animate progress bar
    setTimeout(() => {
      const progressBar = document.querySelector('.progress-bar__fill');
      if (progressBar) {
        progressBar.style.width = `${progressPercentage}%`;
      }
    }, 100);
  }

  /**
   * Show loading state with progress indication
   */
  showLoadingState() {
    this.resultsContent.innerHTML = `
      <div class="loading">
        <div class="loading__spinner"></div>
        <span>Calculating your pregnancy timeline...</span>
      </div>
    `;
    this.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /**
   * Show error message
   */
  showError(message) {
    this.resultsContent.innerHTML = `
      <div class="timeline-item" style="border-color: #EF4444; background: #FEF2F2;">
        <svg class="icon__feathericons timeline-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF4444" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <line x1="15" y1="9" x2="9" y2="15"/>
          <line x1="9" y1="9" x2="15" y2="15"/>
        </svg>
        <div class="timeline-item__content">
          <h3 style="color: #EF4444;">Calculation Error</h3>
          <p>${message}</p>
        </div>
      </div>
    `;
  }

  /**
   * Clear results
   */
  clearResults() {
    this.resultsContent.innerHTML = `
      <div class="results__placeholder">
        <p>Select a calculation method above to see your personalized pregnancy timeline</p>
      </div>
    `;
  }

  /**
   * Toggle between light and dark themes
   */
  toggleTheme() {
    const currentTheme = document.body.dataset.theme;
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.body.dataset.theme = newTheme;
    localStorage.setItem('pregnancy-calculator-theme', newTheme);
    
    // Provide user feedback
    console.log(`Switched to ${newTheme} theme`);
  }

  /**
   * Load saved theme preference
   */
  loadTheme() {
    const savedTheme = localStorage.getItem('pregnancy-calculator-theme');
    if (savedTheme) {
      document.body.dataset.theme = savedTheme;
    } else {
      // Respect system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.body.dataset.theme = prefersDark ? 'dark' : 'light';
    }
  }

  /**
   * Format date for display
   */
  formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  }

  /**
   * Utility function for delays
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Initialize the calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  try {
    const calculator = new PregnancyCalculator();
    
    // Log initialization performance
    const endTime = performance.now();
    console.log(`Calculator initialized in ${(endTime - calculator.startTime).toFixed(2)}ms`);
    
    // Make calculator globally available for debugging
    window.pregnancyCalculator = calculator;
  } catch (error) {
    console.error('Failed to initialize pregnancy calculator:', error);
    
    // Fallback error display
    document.body.innerHTML = `
      <div style="display: flex; justify-content: center; align-items: center; height: 100vh; font-family: Inter, sans-serif;">
        <div style="text-align: center; padding: 2rem; background: #FEF2F2; border: 1px solid #FCA5A5; border-radius: 8px; color: #DC2626;">
          <h2>Application Error</h2>
          <p>Sorry, the calculator failed to load. Please refresh the page and try again.</p>
        </div>
      </div>
    `;
  }
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => {
      console.log('Service worker registration failed: ', err);
    });
  });
}
