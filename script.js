// Create animated presentation slides in the background
function createPresentationSlides() {
    const grid = document.getElementById('presentationsGrid');
    if (!grid) return;
    
    const numSlides = 20;

    for (let i = 0; i < numSlides; i++) {
        const slide = document.createElement('div');
        slide.className = 'presentation-slide';
        
        // Random positioning
        const left = (i % 5) * 20 + Math.random() * 5;
        const top = Math.floor(i / 5) * 20 + Math.random() * 5;
        
        slide.style.left = `${left}%`;
        slide.style.top = `${top}%`;
        slide.style.animationDelay = `${i * 0.5}s`;
        
        // Create slide content
        const content = document.createElement('div');
        content.className = 'slide-content';
        
        const title = document.createElement('div');
        title.className = 'slide-title';
        title.textContent = `Presentation ${i + 1}`;
        
        const bullets = document.createElement('div');
        bullets.className = 'slide-bullets';
        
        for (let j = 0; j < 3; j++) {
            const bullet = document.createElement('div');
            bullet.className = 'bullet';
            bullets.appendChild(bullet);
        }
        
        content.appendChild(title);
        content.appendChild(bullets);
        slide.appendChild(content);
        grid.appendChild(slide);
    }
}

// Check authentication on homepage
window.addEventListener('load', function() {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
        // User is logged in, could show different UI
        console.log('User is authenticated');
    }
});

// Button click handlers for homepage
document.addEventListener('DOMContentLoaded', function() {
    createPresentationSlides();

    // Sign in form handler
    const signinForm = document.getElementById('signinForm');
    if (signinForm) {
        signinForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Check if user exists in localStorage (simple demo authentication)
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Store session
                localStorage.setItem('currentUser', JSON.stringify({
                    email: user.email,
                    name: user.name,
                    plan: user.plan
                }));
                localStorage.setItem('isAuthenticated', 'true');
                
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid email or password. Please try again or sign up.');
            }
        });
    }

    // Sign up form handler
    const signupForm = document.getElementById('signupForm');
    const submitBtn = document.getElementById('submitBtn');
    
    if (signupForm && submitBtn) {
        // Update button text based on selected plan
        function updateSubmitButton() {
            const selectedPlan = document.querySelector('input[name="plan"]:checked')?.value;
            if (selectedPlan === 'pro') {
                submitBtn.textContent = 'Checkout';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
            } else {
                submitBtn.textContent = 'Create Account';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
            }
        }
        
        // Listen for plan changes
        const planRadios = document.querySelectorAll('input[name="plan"]');
        planRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                updateSubmitButton();
                updatePlanSelection();
            });
        });
        
        // Initialize button state
        updateSubmitButton();
        
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const selectedPlan = document.querySelector('input[name="plan"]:checked').value;
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            // Validate passwords match
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            // Validate form
            if (!name || !email || !password) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // If Pro plan, show message that it's in build
            if (selectedPlan === 'pro') {
                alert('Pro plan is in build, use regular plan');
                return;
            }
            
            // Regular plan - create account
            console.log('Regular plan signup:', { name, email, plan: selectedPlan });
            
            // Store user in localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const newUser = {
                name: name,
                email: email,
                password: password,
                plan: selectedPlan,
                createdAt: new Date().toISOString()
            };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Store session
            localStorage.setItem('currentUser', JSON.stringify({
                email: email,
                name: name,
                plan: selectedPlan
            }));
            localStorage.setItem('isAuthenticated', 'true');
            
            alert(`Account created successfully! Welcome to the Regular (Free) plan, ${name}!`);
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        });
    }

    // Plan selection handler
    const planOptions = document.querySelectorAll('.plan-option');
    planOptions.forEach(option => {
        const radio = option.querySelector('input[type="radio"]');
        const card = option.querySelector('.plan-card');
        
        if (card) {
            card.addEventListener('click', function() {
                radio.checked = true;
                updatePlanSelection();
            });
        }
    });

    function updatePlanSelection() {
        planOptions.forEach(option => {
            const radio = option.querySelector('input[type="radio"]');
            const card = option.querySelector('.plan-card');
            if (radio.checked) {
                card.classList.add('selected');
            } else {
                card.classList.remove('selected');
            }
        });
        
        // Update submit button if it exists
        const submitBtn = document.getElementById('submitBtn');
        if (submitBtn) {
            const selectedPlan = document.querySelector('input[name="plan"]:checked')?.value;
            if (selectedPlan === 'pro') {
                submitBtn.textContent = 'Checkout';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
            } else {
                submitBtn.textContent = 'Create Account';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
            }
        }
    }

    // Initialize plan selection
    updatePlanSelection();
});
