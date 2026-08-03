 (function() {
            'use strict';

            // ----- THEME TOGGLE -----
            const toggleBtn = document.getElementById('themeToggle');
            const icon = document.getElementById('themeIcon');
            const html = document.documentElement;

            // load stored theme
            const stored = localStorage.getItem('theme') || 'dark';
            html.setAttribute('data-theme', stored);
            icon.className = stored === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

            toggleBtn.addEventListener('click', function() {
                const current = html.getAttribute('data-theme');
                const next = current === 'dark' ? 'light' : 'dark';
                html.setAttribute('data-theme', next);
                localStorage.setItem('theme', next);
                icon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
            });

            // ----- FORM VALIDATION -----
            const form = document.getElementById('contactForm');

            form.addEventListener('submit', function(e) {
                e.preventDefault();

                // collect fields
                const name = form.querySelector('input[type="text"]');
                const email = form.querySelector('input[type="email"]');
                const subject = form.querySelectorAll('input[type="text"]')[1];
                const message = form.querySelector('textarea');

                // basic check: all required fields have value
                if (name.value.trim() === '' ||
                    email.value.trim() === '' ||
                    subject.value.trim() === '' ||
                    message.value.trim() === '') {
                    alert('Please fill in all fields.');
                    return;
                }

                // simple email check
                if (!email.value.includes('@') || !email.value.includes('.')) {
                    alert('Please enter a valid email address.');
                    return;
                }

                alert('✅ Submitted successfully!');
                form.reset();
            });

        })();