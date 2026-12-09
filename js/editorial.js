/**
 * DNYANDEEP ENGLISH MEDIUM SCHOOL & JR. COLLEGE
 * Institutional Interaction & Media Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Elevation
  const header = document.querySelector('.site-header-doon');
  if (header) {
    const handleScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // 2. Fullscreen Institutional Menu Drawer
  const menuBtn = document.getElementById('doon-menu-btn');
  const drawerOverlay = document.getElementById('doon-drawer-overlay');
  const drawerCloseBtn = document.getElementById('doon-drawer-close');

  if (menuBtn && drawerOverlay) {
    const openMenu = () => {
      drawerOverlay.classList.add('is-active');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (drawerCloseBtn) drawerCloseBtn.focus();
    };

    const closeMenu = () => {
      drawerOverlay.classList.remove('is-active');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuBtn.focus();
    };

    menuBtn.addEventListener('click', openMenu);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMenu);

    drawerOverlay.addEventListener('click', (e) => {
      if (e.target === drawerOverlay) closeMenu();
    });

    drawerOverlay.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    drawerOverlay.querySelectorAll('.drawer-dropdown-toggle').forEach((toggleBtn) => {
      toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const parentGroup = toggleBtn.closest('.drawer-dropdown-group');
        if (!parentGroup) return;
        const isOpen = parentGroup.classList.contains('is-open');

        drawerOverlay.querySelectorAll('.drawer-dropdown-group').forEach((group) => {
          if (group !== parentGroup) {
            group.classList.remove('is-open');
            const otherBtn = group.querySelector('.drawer-dropdown-toggle');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        parentGroup.classList.toggle('is-open', !isOpen);
        toggleBtn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawerOverlay.classList.contains('is-active')) {
        closeMenu();
      }
    });
  }

  // Desktop Navbar Touch / Keyboard Dropdown Support
  const navDropdowns = document.querySelectorAll('.nav-item-dropdown');
  navDropdowns.forEach((item) => {
    const toggle = item.querySelector('.nav-dropdown-toggle');
    if (toggle) {
      toggle.addEventListener('click', (e) => {
        if (window.innerWidth < 1100 || 'ontouchstart' in window) {
          e.preventDefault();
          const isExpanded = item.classList.contains('is-open');
          navDropdowns.forEach((d) => d.classList.remove('is-open'));
          item.classList.toggle('is-open', !isExpanded);
        }
      });
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item-dropdown')) {
      navDropdowns.forEach((d) => d.classList.remove('is-open'));
    }
  });

  // 3. Subtle IntersectionObserver Editorial Reveals
  const observeElements = document.querySelectorAll('.fade-in-observe');
  if ('IntersectionObserver' in window && observeElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    observeElements.forEach((el) => observer.observe(el));
  } else {
    observeElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Hero Video Single Centred Play/Pause Toggle (No Autoplay, School Building Poster Crossfade, Poster Reset on End)
  const heroVideo = document.getElementById('hero-bg-video');
  const heroPosterImg = document.getElementById('hero-poster-img');
  const heroSection = document.getElementById('hero-section');
  const heroPlayOverlay = document.getElementById('hero-play-overlay');

  if (heroVideo) {
    heroVideo.autoplay = false;
    heroVideo.loop = false;
    heroVideo.controls = false;
    heroVideo.setAttribute('poster', 'images/premises-sports-ground.webp');
    if (!heroVideo.paused) {
      heroVideo.pause();
    }

    let fadeOutTimer = null;
    let posterResetTimer = null;
    let lastPlayStartAt = 0;

    const clearFadeTimer = () => {
      if (fadeOutTimer !== null) {
        window.clearTimeout(fadeOutTimer);
        fadeOutTimer = null;
      }
    };

    const clearPosterResetTimer = () => {
      if (posterResetTimer !== null) {
        window.clearTimeout(posterResetTimer);
        posterResetTimer = null;
      }
    };

    const setPosterVisible = (visible) => {
      if (heroPosterImg) {
        heroPosterImg.classList.toggle('is-hidden-poster', !visible);
      }
      heroVideo.classList.toggle('is-video-active', !visible);
    };

    const scheduleFadeOut = (delayMs) => {
      clearFadeTimer();
      if (!heroPlayOverlay || heroVideo.paused) return;
      fadeOutTimer = window.setTimeout(() => {
        if (!heroVideo.paused && heroPlayOverlay) {
          heroPlayOverlay.classList.add('is-hidden');
        }
        fadeOutTimer = null;
      }, delayMs);
    };

    const syncToggleUi = (playing) => {
      if (!heroPlayOverlay) return;
      heroPlayOverlay.classList.toggle('is-playing', playing);
      heroPlayOverlay.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
      if (!playing) {
        clearFadeTimer();
        heroPlayOverlay.classList.remove('is-hidden');
      }
    };

    setPosterVisible(true);
    syncToggleUi(false);

    const startUserPlayback = () => {
      clearPosterResetTimer();
      heroVideo.muted = false;
      lastPlayStartAt = Date.now();
      const playPromise = heroVideo.play();
      const onStarted = () => {
        lastPlayStartAt = Date.now();
        setPosterVisible(false);
        syncToggleUi(true);
        heroPlayOverlay?.classList.remove('is-hidden');
        scheduleFadeOut(1000);
      };
      if (playPromise !== undefined) {
        playPromise
          .then(onStarted)
          .catch(() => {
            heroVideo.muted = true;
            heroVideo.play().then(onStarted).catch(() => {
              setPosterVisible(true);
              syncToggleUi(false);
            });
          });
      } else {
        onStarted();
      }
    };

    const toggleUserPlayback = () => {
      if (heroVideo.paused) {
        startUserPlayback();
      } else {
        heroVideo.pause();
        syncToggleUi(false);
      }
    };

    if (heroPlayOverlay) {
      heroPlayOverlay.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleUserPlayback();
      });

      heroPlayOverlay.addEventListener('focus', () => {
        clearFadeTimer();
        heroPlayOverlay.classList.remove('is-hidden');
      });

      heroPlayOverlay.addEventListener('mouseenter', () => {
        if (!heroVideo.paused && Date.now() - lastPlayStartAt > 350) {
          clearFadeTimer();
          heroPlayOverlay.classList.remove('is-hidden');
        }
      });

      heroPlayOverlay.addEventListener('mouseleave', () => {
        if (!heroVideo.paused) {
          scheduleFadeOut(1000);
        }
      });
    }

    if (heroSection && heroPlayOverlay) {
      const revealWhilePlaying = () => {
        if (heroVideo.paused) return;
        if (Date.now() - lastPlayStartAt < 350) return;
        heroPlayOverlay.classList.remove('is-hidden');
        scheduleFadeOut(2500);
      };

      heroSection.addEventListener('mouseenter', revealWhilePlaying);
      heroSection.addEventListener('mousemove', revealWhilePlaying, { passive: true });

      heroSection.addEventListener('mouseleave', () => {
        if (!heroVideo.paused) {
          clearFadeTimer();
          heroPlayOverlay.classList.add('is-hidden');
        }
      });

      // Tapping anywhere on the hero surface on mobile (outside links/CTA/button) reveals the pause button
      heroSection.addEventListener('click', (e) => {
        if (heroVideo.paused) return;
        if (e.target.closest('a, button')) return;
        heroPlayOverlay.classList.remove('is-hidden');
        scheduleFadeOut(2500);
      });
    }

    heroVideo.addEventListener('playing', () => {
      clearPosterResetTimer();
      setPosterVisible(false);
      syncToggleUi(true);
      if (Date.now() - lastPlayStartAt < 100) {
        lastPlayStartAt = Date.now();
        scheduleFadeOut(1000);
      }
    });

    heroVideo.addEventListener('pause', () => {
      if (!heroVideo.seeking) {
        syncToggleUi(false);
      }
    });

    // When video finishes, fade school building image back in cleanly and restore centre play icon
    heroVideo.addEventListener('ended', () => {
      heroVideo.pause();
      setPosterVisible(true);
      syncToggleUi(false);
      clearPosterResetTimer();
      posterResetTimer = window.setTimeout(() => {
        if (heroVideo.paused) {
          heroVideo.currentTime = 0;
          heroVideo.load();
        }
        posterResetTimer = null;
      }, 420);
    });

    // Pause only if currently playing when scrolling offscreen or hiding tab (never auto-play)
    if ('IntersectionObserver' in window && heroSection) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting && !heroVideo.paused) {
              heroVideo.pause();
            }
          });
        },
        { threshold: 0.08 }
      );
      heroObserver.observe(heroSection);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !heroVideo.paused) {
        heroVideo.pause();
      }
    });
  }

  // 5. Lucide Icons
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // 6. Parent Perspectives Switcher (All Screen Sizes, Prev/Next + Swipe + Dots)
  const testimonialCarousels = document.querySelectorAll('.testimonials-carousel-container');
  testimonialCarousels.forEach((container) => {
    const track = container.querySelector('.testimonials-carousel-track');
    const slides = container.querySelectorAll('.testimonials-carousel-slide');
    const dotsContainer = container.querySelector('.testimonials-dots');
    const prevBtn = container.querySelector('.testimonials-prev-btn');
    const nextBtn = container.querySelector('.testimonials-next-btn');
    if (!track || slides.length <= 1) return;

    let currentIndex = 0;
    let autoSlideTimer = null;
    let startX = 0;
    let isDragging = false;

    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `testimonials-dot ${idx === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Read parent quote ${idx + 1}`);
        dot.addEventListener('click', () => {
          goToSlide(idx);
          resetTimer();
        });
        dotsContainer.appendChild(dot);
      });
    }

    const updateDots = () => {
      if (!dotsContainer) return;
      dotsContainer.querySelectorAll('.testimonials-dot').forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    };

    const goToSlide = (idx) => {
      currentIndex = (idx + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      updateDots();
    };

    const startTimer = () => {
      autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), 6000);
    };

    const stopTimer = () => {
      if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
      }
    };

    const resetTimer = () => {
      stopTimer();
      startTimer();
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        resetTimer();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        resetTimer();
      });
    }

    container.addEventListener('mouseenter', stopTimer);
    container.addEventListener('mouseleave', startTimer);
    container.addEventListener('touchstart', (e) => {
      stopTimer();
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const diffX = e.changedTouches[0].clientX - startX;
      if (Math.abs(diffX) > 40) {
        goToSlide(diffX > 0 ? currentIndex - 1 : currentIndex + 1);
      }
      startTimer();
    }, { passive: true });

    startTimer();
  });

  // 7. Blog Category Filter
  const blogFilterBar = document.querySelector('.blog-filter-bar');
  if (blogFilterBar) {
    const filterBtns = blogFilterBar.querySelectorAll('.blog-filter-btn');
    const postCards = document.querySelectorAll('.blog-post-card');
    const emptyState = document.querySelector('.blog-empty-state');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const selectedCategory = btn.getAttribute('data-category');

        filterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        let visibleCount = 0;

        postCards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          const isMatch = (selectedCategory === 'all' || cardCategory === selectedCategory);

          if (isMatch) {
            visibleCount++;
            card.classList.remove('is-hidden');
            requestAnimationFrame(() => card.classList.remove('fade-out'));
          } else {
            card.classList.add('fade-out');
            setTimeout(() => {
              if (card.classList.contains('fade-out')) {
                card.classList.add('is-hidden');
              }
            }, 280);
          }
        });

        if (emptyState) {
          if (visibleCount === 0) {
            setTimeout(() => emptyState.classList.add('is-visible'), 280);
          } else {
            emptyState.classList.remove('is-visible');
          }
        }
      });
    });
  }

  // 8. Footer Active Page Link Highlight
  const currentPageKey = (window.location.pathname.split('/').pop() || 'index.html').replace(/\.html$/i, '') || 'index';
  document.querySelectorAll('.doon-footer .footer-nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('#')) return;
    const linkKey = href.split('#')[0].split('?')[0].replace(/\.html$/i, '') || 'index';
    if (linkKey === currentPageKey) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
});
