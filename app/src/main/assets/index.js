document.addEventListener('DOMContentLoaded', () => {

    // Bottom Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.screen');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            screens.forEach(screen => screen.classList.remove('active'));

            // Add active class to clicked item and corresponding screen
            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            
            // Re-trigger ring animation if home is selected
            if(targetId === 'home-screen') {
                updateRing(state.steps);
            }
        });
    });

    // FAB logic
    const fabButton = document.querySelector('.floating-fab');
    const fabIcon = document.getElementById('fab-icon');
    let isTracking = true;

    fabButton.addEventListener('click', () => {
        isTracking = !isTracking;
        if (isTracking) {
            fabIcon.textContent = 'pause';
            fabButton.style.background = 'linear-gradient(135deg, #ff5e62, #ff9966)';
            fabButton.style.boxShadow = '0 10px 25px rgba(255, 94, 98, 0.4)';
        } else {
            fabIcon.textContent = 'play_arrow';
            fabButton.style.background = 'var(--accent-gradient)';
            fabButton.style.boxShadow = '0 10px 25px rgba(177, 34, 229, 0.4)';
        }
    });

    // Initial state
    fabIcon.textContent = 'pause';
    fabButton.style.background = 'linear-gradient(135deg, #ff5e62, #ff9966)';
    fabButton.style.boxShadow = '0 10px 25px rgba(255, 94, 98, 0.4)';


    // Dynamic Mock Data Logic
    const state = {
        steps: 8432,
        goal: 10000,
        calories: 420,
        fat: 0.05,
        distance: 6.2,
        friendSteps: 8400
    };

    const stepsEl = document.getElementById('dynamic-steps');
    const calsEl = document.getElementById('dynamic-cals');
    const fatEl = document.getElementById('dynamic-fat');
    const distEl = document.getElementById('dynamic-dist');
    const friendStepsEl = document.getElementById('friend-dynamic-steps');
    
    // SVG Ring Math
    // r = 100, C = 2 * pi * 100 = ~628
    const calculateOffset = (steps, goal) => {
        const percent = Math.min(steps / goal, 1);
        const circumference = 628;
        return circumference - (percent * circumference);
    };

    const updateRing = (steps) => {
        const ringLine = document.querySelector('.ring-progress');
        if(ringLine) {
            // initial offset for start
            ringLine.style.transition = 'none';
            ringLine.style.strokeDashoffset = 628;
            
            // force reflow
            void ringLine.offsetWidth;

            ringLine.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
            ringLine.style.strokeDashoffset = calculateOffset(steps, state.goal);
        }
    }

    // Set initial ring
    setTimeout(() => {
        updateRing(state.steps);
    }, 100);

    // Live tracking simulation
    setInterval(() => {
        // Only run if tracking is active and on home screen
        if (!isTracking || !document.getElementById('home-screen').classList.contains('active')) return;

        // Add 1-3 steps randomly
        const stepIncrease = Math.floor(Math.random() * 3) + 1;
        state.steps += stepIncrease;
        
        // Update stats proportionally
        state.calories += (stepIncrease * 0.04);
        state.fat += (stepIncrease * 0.000005);
        state.distance += (stepIncrease * 0.0008);
        
        // Update Friend steps occasionally
        if (Math.random() > 0.6) {
            state.friendSteps += Math.floor(Math.random() * 4);
        }

        // Format to UI
        stepsEl.textContent = state.steps.toLocaleString();
        calsEl.innerHTML = `${Math.floor(state.calories)} <span class="unit">kcal</span>`;
        fatEl.innerHTML = `${state.fat.toFixed(3)} <span class="unit">kg</span>`;
        distEl.innerHTML = `${state.distance.toFixed(2)} <span class="unit">km</span>`;
        friendStepsEl.textContent = `${state.friendSteps.toLocaleString()} steps`;

        // Update Ring softly
        const ringLine = document.querySelector('.ring-progress');
        if(ringLine) {
            ringLine.style.strokeDashoffset = calculateOffset(state.steps, state.goal);
        }

        // Update Social Leaderboard
        const socialStepsEl = document.getElementById('social-dynamic-steps');
        if(socialStepsEl) socialStepsEl.textContent = `${state.steps.toLocaleString()} steps`;
        
        const socialFriendEl = document.getElementById('social-friend-dynamic');
        if(socialFriendEl) socialFriendEl.textContent = `${state.friendSteps.toLocaleString()} steps`;

    }, 3000); // updates every 3 seconds

    // Theme Modal logic
    const settingsBtn = document.getElementById('settings-btn');
    const themeModal = document.getElementById('theme-modal');
    const closeModal = document.getElementById('close-modal');
    
    if(settingsBtn && themeModal) {
        settingsBtn.addEventListener('click', () => {
            themeModal.classList.add('active');
        });
    }
    if(closeModal && themeModal) {
        closeModal.addEventListener('click', () => {
            themeModal.classList.remove('active');
        });
    }
    
    // Theme Options
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const colorStart = e.target.getAttribute('data-color-start');
            const colorEnd = e.target.getAttribute('data-color-end');
            
            document.documentElement.style.setProperty('--accent-blue', colorStart);
            document.documentElement.style.setProperty('--accent-purple', colorEnd);
            
            themeModal.classList.remove('active');
        });
    });

});
