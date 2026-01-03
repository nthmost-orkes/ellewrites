/**
 * Elle Pattern Analysis - Interactive Features
 */

document.addEventListener('DOMContentLoaded', function() {

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Timeline filtering by pattern tag
    const tags = document.querySelectorAll('.tag');
    const timelineItems = document.querySelectorAll('.timeline-item');
    let activeFilter = null;

    tags.forEach(tag => {
        tag.addEventListener('click', function() {
            const pattern = this.textContent.trim();

            if (activeFilter === pattern) {
                // Clear filter
                activeFilter = null;
                timelineItems.forEach(item => item.classList.remove('filtered-out'));
                tags.forEach(t => t.classList.remove('active-filter'));
            } else {
                // Apply filter
                activeFilter = pattern;
                tags.forEach(t => t.classList.remove('active-filter'));
                this.classList.add('active-filter');

                timelineItems.forEach(item => {
                    const itemTags = item.querySelectorAll('.tag');
                    const hasPattern = Array.from(itemTags).some(t =>
                        t.textContent.trim() === pattern
                    );
                    if (hasPattern) {
                        item.classList.remove('filtered-out');
                    } else {
                        item.classList.add('filtered-out');
                    }
                });
            }
        });
    });

    // Glitch effect on hover for headers
    const glitchElements = document.querySelectorAll('.glitch');
    glitchElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.classList.add('glitch-active');
        });
        el.addEventListener('mouseleave', function() {
            this.classList.remove('glitch-active');
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Apply to timeline items and pattern details
    document.querySelectorAll('.timeline-item, .pattern-detail, .pattern-card').forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });

    // Terminal typing effect
    const terminals = document.querySelectorAll('.terminal-body');
    terminals.forEach(terminal => {
        const lines = terminal.querySelectorAll('.terminal-line');
        lines.forEach((line, idx) => {
            line.style.animationDelay = (idx * 0.3) + 's';
        });
    });

    // Quote block highlight on scroll
    const quoteBlocks = document.querySelectorAll('.quote-block');
    const quoteObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('quote-visible');
            }
        });
    }, { threshold: 0.5 });

    quoteBlocks.forEach(quote => {
        quoteObserver.observe(quote);
    });

    // Pattern navigation highlighting
    const patternSections = document.querySelectorAll('.pattern-detail');
    const patternLinks = document.querySelectorAll('.pattern-nav a');

    if (patternSections.length && patternLinks.length) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    patternLinks.forEach(link => {
                        link.classList.toggle('active',
                            link.getAttribute('href') === '#' + id
                        );
                    });
                }
            });
        }, { threshold: 0.3 });

        patternSections.forEach(section => {
            navObserver.observe(section);
        });
    }

    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // Stage badge tooltips
    const stageBadges = document.querySelectorAll('.stage-badge');
    const stageDescriptions = {
        'stage-1': 'Hardening: Positions crystallize, tension rises',
        'stage-2': 'Debate: Polarization, verbal confrontation',
        'stage-3': 'Actions Not Words: Talk replaced by action',
        'stage-4': 'Images/Coalitions: Recruiting allies, reputation campaigns',
        'stage-5': 'Loss of Face: Public attacks on character',
        'stage-6': 'Threats: Ultimatums, accelerating conflict',
        'stage-7': 'Limited Destructive Blows: Damaging actions',
        'stage-8': 'Fragmentation: Destroying opponent\'s system',
        'stage-9': 'Together into the Abyss: Mutual destruction'
    };

    stageBadges.forEach(badge => {
        const stageClass = Array.from(badge.classList).find(c => c.startsWith('stage-'));
        if (stageClass && stageDescriptions[stageClass]) {
            badge.setAttribute('title', stageDescriptions[stageClass]);
        }
    });

    // Copy quote functionality
    quoteBlocks.forEach(quote => {
        quote.addEventListener('click', function() {
            const text = this.querySelector('p').textContent;
            const cite = this.querySelector('cite');
            const fullQuote = cite ? '"' + text + '" ' + cite.textContent : '"' + text + '"';

            navigator.clipboard.writeText(fullQuote).then(() => {
                const original = this.style.borderColor;
                this.style.borderColor = 'var(--green)';
                setTimeout(() => {
                    this.style.borderColor = original;
                }, 500);
            });
        });
    });

    // Keyboard navigation for timeline
    document.addEventListener('keydown', function(e) {
        if (e.key === 'j' || e.key === 'ArrowDown') {
            const items = document.querySelectorAll('.timeline-item:not(.filtered-out)');
            const current = document.querySelector('.timeline-item.focused');
            if (current) {
                const idx = Array.from(items).indexOf(current);
                if (idx < items.length - 1) {
                    current.classList.remove('focused');
                    items[idx + 1].classList.add('focused');
                    items[idx + 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else if (items.length) {
                items[0].classList.add('focused');
                items[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        if (e.key === 'k' || e.key === 'ArrowUp') {
            const items = document.querySelectorAll('.timeline-item:not(.filtered-out)');
            const current = document.querySelector('.timeline-item.focused');
            if (current) {
                const idx = Array.from(items).indexOf(current);
                if (idx > 0) {
                    current.classList.remove('focused');
                    items[idx - 1].classList.add('focused');
                    items[idx - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        }

        if (e.key === 'Escape') {
            document.querySelectorAll('.focused').forEach(el => el.classList.remove('focused'));
            document.querySelectorAll('.filtered-out').forEach(el => el.classList.remove('filtered-out'));
            document.querySelectorAll('.active-filter').forEach(el => el.classList.remove('active-filter'));
            activeFilter = null;
        }
    });

    console.log('Elle Pattern Analysis loaded. Use j/k or arrow keys to navigate timeline.');
});
