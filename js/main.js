/* ========================================
   main.js - Gemilang Katun Outbound
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {

  // --- Mobile Navbar Toggle ---
  const toggle = document.querySelector('.navbar-toggle');
  const navMenu = document.querySelector('.navbar-nav');

  if (toggle && navMenu) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      navMenu.classList.toggle('open');
      toggle.classList.toggle('active');
    });

    // Close menu when clicking a nav link
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        toggle.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!navMenu.contains(e.target) && !toggle.contains(e.target)) {
        navMenu.classList.remove('open');
        toggle.classList.remove('active');
      }
    });
  }

  // --- Navbar Scroll Effect ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // --- Scroll Animations ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
    observer.observe(el);
  });

  // --- TOC Auto Generate & Toggle ---
  const tocBody = document.querySelector('.toc-body');
  const tocHeader = document.querySelector('.toc-header');

  if (tocBody && tocHeader) {
    const articleBody = document.querySelector('.article-body');
    if (articleBody) {
      const headings = articleBody.querySelectorAll('h2, h3');
      const tocList = document.createElement('ul');

      headings.forEach(function (heading, index) {
        // Create ID for linking
        if (!heading.id) {
          heading.id = 'section-' + index;
        }

        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + heading.id;
        a.textContent = heading.textContent;

        if (heading.tagName === 'H3') {
          a.classList.add('toc-h3');
        }

        li.appendChild(a);
        tocList.appendChild(li);
      });

      tocBody.innerHTML = '';
      tocBody.appendChild(tocList);

      // Set initial max-height for animation
      tocBody.style.maxHeight = tocBody.scrollHeight + 'px';
    }

    // Toggle TOC
    tocHeader.addEventListener('click', function () {
      var toggleIcon = tocHeader.querySelector('.toc-toggle');
      tocBody.classList.toggle('collapsed');
      if (tocBody.classList.contains('collapsed')) {
        if (toggleIcon) toggleIcon.textContent = '▶ Tampilkan';
      } else {
        tocBody.style.maxHeight = tocBody.scrollHeight + 'px';
        if (toggleIcon) toggleIcon.textContent = '▼ Sembunyikan';
      }
    });
  }

  // --- FAQ Toggle ---
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');

      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(function (faq) {
        faq.classList.remove('open');
      });

      // Open clicked item if it was closed
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // --- Share Buttons ---
  document.querySelectorAll('.share-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var url = encodeURIComponent(window.location.href);
      var title = encodeURIComponent(document.title);
      var shareUrl = '';

      if (btn.classList.contains('wa')) {
        shareUrl = 'https://wa.me/?text=' + title + '%20' + url;
      } else if (btn.classList.contains('fb')) {
        shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
      } else if (btn.classList.contains('tw')) {
        shareUrl = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + title;
      } else if (btn.classList.contains('li')) {
        shareUrl = 'https://www.linkedin.com/sharing/share-offsite/?url=' + url;
      }

      if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
      }
    });
  });

  // --- Scroll to Top ---
  var scrollBtn = document.querySelector('.scroll-top-btn');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Counter Animation ---
  function animateCounters() {
    document.querySelectorAll('.stat-item .number').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count') || el.textContent);
      var suffix = el.textContent.replace(/[0-9]/g, '');
      var duration = 1500;
      var step = Math.ceil(target / (duration / 30));
      var current = 0;

      var timer = setInterval(function () {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, 30);
    });
  }

  var statsSection = document.querySelector('.about-stats');
  if (statsSection) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounters();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
  }

});
