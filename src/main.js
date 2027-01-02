
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const leaderboard = document.getElementById('leaderboard-list');

  if (leaderboard) {
    leaderboard.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">✦</span>
        <h3>The spotlight is waiting.</h3>
        <p>Be among the first identities featured here.</p>
        <span class="demo-label">DEMO PREVIEW · NO LIVE ENTRIES</span>
      </div>
    `;
  }

  // Smooth scrolling for internal navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href');

      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Update the copyright year automatically
  document.querySelectorAll('.copyright').forEach(element => {
    element.textContent =
      `© ${new Date().getFullYear()} BHAPUMA SPOTLIGHT. All rights reserved.`;
  });

  // Reveal sections when they enter the viewport
  const sections = document.querySelectorAll(
    '.leaderboard-section, .join-section, .info-section, .about-section'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    sections.forEach(section => {
      section.classList.add('section-reveal');
      observer.observe(section);
    });
  } else {
    sections.forEach(section => {
      section.classList.add('section-visible');
    });
  }

  console.info('BHAPUMA SPOTLIGHT initialized successfully.');
});
