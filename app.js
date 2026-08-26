document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Mobile Menu Toggle
    // ==========================================
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const menuIcon = menuBtn ? menuBtn.querySelector('i') : null;

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                if (menuIcon) {
                    menuIcon.classList.remove('fa-bars');
                    menuIcon.classList.add('fa-xmark');
                }
            } else {
                mobileMenu.classList.add('hidden');
                if (menuIcon) {
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                }
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                if (menuIcon) {
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                }
            });
        });

        document.addEventListener('click', (e) => {
            if (!mobileMenu.classList.contains('hidden') && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                mobileMenu.classList.add('hidden');
                if (menuIcon) {
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                }
            }
        });
    }

    // ==========================================
    // 2. Sticky Header Styling on Scroll
    // ==========================================
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-md', 'bg-white/90');
            header.classList.remove('shadow-sm', 'bg-white/70');
        } else {
            header.classList.add('shadow-sm', 'bg-white/70');
            header.classList.remove('shadow-md', 'bg-white/90');
        }
    });

    // ==========================================
    // 3. Testimonials Slider
    // ==========================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    const dots = document.querySelectorAll('.dot-btn');
    let currentSlide = 0;
    const slideCount = slides.length;
    let autoSlideInterval;

    function showSlide(index) {
        if (slides.length === 0) return;
        
        if (index >= slideCount) currentSlide = 0;
        else if (index < 0) currentSlide = slideCount - 1;
        else currentSlide = index;

        slides.forEach((slide, i) => {
            slide.classList.remove('opacity-100', 'translate-x-0');
            slide.classList.add('opacity-0');
            
            if (i === currentSlide) {
                slide.classList.remove('opacity-0', 'translate-x-full', '-translate-x-full');
                slide.classList.add('opacity-100', 'translate-x-0');
            } else if (i < currentSlide) {
                slide.classList.add('-translate-x-full');
                slide.classList.remove('translate-x-full');
            } else {
                slide.classList.add('translate-x-full');
                slide.classList.remove('-translate-x-full');
            }
        });

        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.add('bg-brand-600');
                dot.classList.remove('bg-slate-300');
            } else {
                dot.classList.remove('bg-brand-600');
                dot.classList.add('bg-slate-300');
            }
        });
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 8000);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }

    if (prevBtn && nextBtn && slides.length > 0) {
        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
            startAutoSlide();
        });

        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
            startAutoSlide();
        });

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const targetIndex = parseInt(dot.getAttribute('data-slide'));
                showSlide(targetIndex);
                startAutoSlide();
            });
        });

        showSlide(0);
        startAutoSlide();
    }

    // ==========================================
    // 4. Before / After Brackets Slider Logic
    // ==========================================
    const orthoSlider = document.getElementById('ortho-slider');
    if (orthoSlider) {
        const rangeInput = orthoSlider.querySelector('.ba-range');
        rangeInput.addEventListener('input', (e) => {
            const val = e.target.value;
            orthoSlider.style.setProperty('--exposure', `${val}%`);
        });
    }

    // ==========================================
    // 5. Scroll-triggered Reveal Animations
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
    
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.08,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    // ==========================================
    // 6. STUPENDOUS MULTI-STEP BOOKING FORM
    // ==========================================
    
    // Step Container Nodes
    const step1Div = document.getElementById('form-step-1');
    const step2Div = document.getElementById('form-step-2');
    const step3Div = document.getElementById('form-step-3');
    
    // Step Indicators
    const stepIndicatorText = document.getElementById('step-indicator');
    const trackerStep1 = document.getElementById('tracker-step-1');
    const trackerStep2 = document.getElementById('tracker-step-2');
    const trackerStep3 = document.getElementById('tracker-step-3');
    const bullet1 = document.getElementById('bullet-1');
    const bullet2 = document.getElementById('bullet-2');
    const bullet3 = document.getElementById('bullet-3');

    // Form Inputs / Hidden values
    const selectedServiceInput = document.getElementById('selected-service');
    const selectedDoctorInput = document.getElementById('selected-doctor');
    const selectedTimeInput = document.getElementById('selected-time');
    const mainDatePicker = document.getElementById('date');

    // Navigation buttons
    const nextToStep2 = document.getElementById('next-to-step-2');
    const nextToStep3 = document.getElementById('next-to-step-3');
    const backToStep1 = document.getElementById('back-to-step-1');
    const backToStep2 = document.getElementById('back-to-step-2');

    // Step 3 summary element
    const step3SummaryInfo = document.getElementById('step-3-summary-info');

    // ------------------------------------------
    // A. STEP 1: Service & Doctor Interactive Pills
    // ------------------------------------------
    const servicePills = document.querySelectorAll('.service-pill');
    const doctorCards = document.querySelectorAll('.doctor-card');

    servicePills.forEach(pill => {
        pill.addEventListener('click', () => {
            servicePills.forEach(p => p.classList.remove('selected'));
            pill.classList.add('selected');
            selectedServiceInput.value = pill.getAttribute('data-value');
        });
    });

    doctorCards.forEach(card => {
        card.addEventListener('click', () => {
            doctorCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedDoctorInput.value = card.getAttribute('data-value');
        });
    });

    // ------------------------------------------
    // B. STEP 2: Calendar Quick Days Generator & Time Slots
    // ------------------------------------------
    const quickDaysContainer = document.getElementById('calendar-quick-days');
    const timeSlots = document.querySelectorAll('.time-slot');

    // Generate 5 active business days (skipping Sundays)
    function generateQuickDays() {
        if (!quickDaysContainer) return;
        quickDaysContainer.innerHTML = ''; // clear

        const daysOfWeekShort = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];
        let daysGenerated = 0;
        let dayOffset = 0;

        while (daysGenerated < 5) {
            const tempDate = new Date();
            tempDate.setDate(tempDate.getDate() + dayOffset);

            // Skip Sunday (0)
            if (tempDate.getDay() === 0) {
                dayOffset++;
                continue;
            }

            // Safe Local formatting for YYYY-MM-DD
            const y = tempDate.getFullYear();
            const m = String(tempDate.getMonth() + 1).padStart(2, '0');
            const d = String(tempDate.getDate()).padStart(2, '0');
            const dateStr = `${y}-${m}-${d}`;

            // Create pill elements
            const dayPill = document.createElement('button');
            dayPill.type = 'button';
            dayPill.className = 'day-pill flex flex-col items-center justify-center p-3 rounded-2xl border-2 border-slate-200 bg-white min-w-[65px] transition-all focus:outline-none';
            dayPill.setAttribute('data-date', dateStr);

            const dayLabel = document.createElement('span');
            dayLabel.className = 'text-[9px] font-bold uppercase text-slate-400';
            dayLabel.textContent = daysOfWeekShort[tempDate.getDay()];

            const dayNum = document.createElement('span');
            dayNum.className = 'text-base font-extrabold text-slate-900 mt-0.5';
            dayNum.textContent = tempDate.getDate();

            dayPill.appendChild(dayLabel);
            dayPill.appendChild(dayNum);
            quickDaysContainer.appendChild(dayPill);

            // Bind click handler
            dayPill.addEventListener('click', () => {
                document.querySelectorAll('.day-pill').forEach(dp => dp.classList.remove('selected'));
                dayPill.classList.add('selected');
                mainDatePicker.value = dateStr;
            });

            daysGenerated++;
            dayOffset++;
        }
    }

    generateQuickDays();

    // Set min date of manual date picker to today
    if (mainDatePicker) {
        const todayStr = new Date().toISOString().split('T')[0];
        mainDatePicker.setAttribute('min', todayStr);
        
        // Clear quick days selection if date is changed manually
        mainDatePicker.addEventListener('change', () => {
            document.querySelectorAll('.day-pill').forEach(dp => {
                if (dp.getAttribute('data-date') === mainDatePicker.value) {
                    dp.classList.add('selected');
                } else {
                    dp.classList.remove('selected');
                }
            });
        });
    }

    // Time slots click handlers
    timeSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            timeSlots.forEach(s => s.classList.remove('selected'));
            slot.classList.add('selected');
            selectedTimeInput.value = slot.getAttribute('data-time');
        });
    });

    // ------------------------------------------
    // C. Step Navigation & Validation Lógica
    // ------------------------------------------

    function updateStepTracker(activeStep) {
        // Reset styles
        trackerStep1.classList.add('opacity-50');
        trackerStep2.classList.add('opacity-50');
        trackerStep3.classList.add('opacity-50');
        
        bullet1.className = 'absolute -left-[33px] bg-slate-200 text-slate-500 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white transition-all';
        bullet2.className = 'absolute -left-[33px] bg-slate-200 text-slate-500 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white transition-all';
        bullet3.className = 'absolute -left-[33px] bg-slate-200 text-slate-500 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white transition-all';

        if (activeStep === 1) {
            trackerStep1.classList.remove('opacity-50');
            bullet1.className = 'absolute -left-[33px] bg-brand-600 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white transition-all shadow';
            stepIndicatorText.textContent = 'Paso 1 de 3';
        } else if (activeStep === 2) {
            trackerStep2.classList.remove('opacity-50');
            bullet2.className = 'absolute -left-[33px] bg-brand-600 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white transition-all shadow';
            stepIndicatorText.textContent = 'Paso 2 de 3';
        } else if (activeStep === 3) {
            trackerStep3.classList.remove('opacity-50');
            bullet3.className = 'absolute -left-[33px] bg-brand-600 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white transition-all shadow';
            stepIndicatorText.textContent = 'Paso 3 de 3';
        }
    }

    if (nextToStep2) {
        nextToStep2.addEventListener('click', () => {
            // Validation step 1
            if (!selectedServiceInput.value) {
                alert('Por favor, selecciona un tratamiento.');
                const container = document.getElementById('service-pills-container');
                container.classList.add('ring-2', 'ring-rose-500', 'rounded-2xl', 'p-2');
                setTimeout(() => container.classList.remove('ring-2', 'ring-rose-500', 'p-2'), 2500);
                return;
            }

            // Slide transitions
            step1Div.classList.add('hidden');
            step2Div.classList.remove('hidden');
            updateStepTracker(2);
        });
    }

    if (nextToStep3) {
        nextToStep3.addEventListener('click', () => {
            // Validation step 2
            if (!mainDatePicker.value) {
                alert('Por favor, selecciona una fecha en el calendario.');
                mainDatePicker.classList.add('ring-2', 'ring-rose-500');
                setTimeout(() => mainDatePicker.classList.remove('ring-2', 'ring-rose-500'), 2500);
                return;
            }
            if (!selectedTimeInput.value) {
                alert('Por favor, selecciona un horario disponible.');
                const container = document.getElementById('time-slots-container');
                timeSlots.forEach(s => s.classList.add('border-rose-400'));
                setTimeout(() => timeSlots.forEach(s => s.classList.remove('border-rose-400')), 2500);
                return;
            }

            // Get selected names
            const serviceVal = selectedServiceInput.value;
            const doctorVal = selectedDoctorInput.value;
            
            // Map values to text
            let serviceText = 'Evaluación General';
            if (serviceVal === 'ortodoncia') serviceText = 'Ortodoncia';
            else if (serviceVal === 'implantes') serviceText = 'Implantes Dentales';
            else if (serviceVal === 'estetica') serviceText = 'Estética / Blanqueamiento';

            let doctorText = 'Cualquier Especialista';
            if (doctorVal === 'dr-ruiz') doctorText = 'Dr. Alejandro Ruiz';
            else if (doctorVal === 'dra-mendez') doctorText = 'Dra. Sofía Méndez';
            else if (doctorVal === 'dr-gomez') doctorText = 'Dr. Carlos Gómez';

            // Format date nicely
            const dateObj = new Date(mainDatePicker.value + 'T00:00:00');
            const dateOptions = { weekday: 'long', month: 'long', day: 'numeric' };
            const formattedDate = dateObj.toLocaleDateString('es-ES', dateOptions);

            // Populate step 3 preview card text
            step3SummaryInfo.innerHTML = `Cita de <strong>${serviceText}</strong> con <strong>${doctorText}</strong> el <strong>${formattedDate}</strong> a las <strong>${selectedTimeInput.value}</strong>.`;

            // Slide transition
            step2Div.classList.add('hidden');
            step3Div.classList.remove('hidden');
            updateStepTracker(3);
        });
    }

    if (backToStep1) {
        backToStep1.addEventListener('click', () => {
            step2Div.classList.add('hidden');
            step1Div.classList.remove('hidden');
            updateStepTracker(1);
        });
    }

    if (backToStep2) {
        backToStep2.addEventListener('click', () => {
            step3Div.classList.add('hidden');
            step2Div.classList.remove('hidden');
            updateStepTracker(2);
        });
    }

    // ------------------------------------------
    // D. Modal & Final Submit handling
    // ------------------------------------------
    const bookingForm = document.getElementById('booking-form');
    const confirmationModal = document.getElementById('confirmation-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const closeModalX = document.getElementById('close-modal-x');
    const closeModalOverlay = document.getElementById('close-modal-overlay');

    const summaryName = document.getElementById('summary-name');
    const summaryService = document.getElementById('summary-service');
    const summaryDoctor = document.getElementById('summary-doctor');
    const summaryDatetime = document.getElementById('summary-datetime');

    function openModal() {
        if (confirmationModal) {
            confirmationModal.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
        }
    }

    function closeModal() {
        if (confirmationModal) {
            confirmationModal.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Final submit data compilation
            const nameVal = document.getElementById('name').value;
            const serviceVal = selectedServiceInput.value;
            const doctorVal = selectedDoctorInput.value;
            const dateVal = mainDatePicker.value;
            const timeVal = selectedTimeInput.value;

            // Text transformations
            let serviceText = 'Evaluación General';
            if (serviceVal === 'ortodoncia') serviceText = 'Ortodoncia';
            else if (serviceVal === 'implantes') serviceText = 'Implantes Dentales';
            else if (serviceVal === 'estetica') serviceText = 'Estética / Blanqueamiento';

            let doctorText = 'Cualquier Especialista';
            if (doctorVal === 'dr-ruiz') doctorText = 'Dr. Alejandro Ruiz';
            else if (doctorVal === 'dra-mendez') doctorText = 'Dra. Sofía Méndez';
            else if (doctorVal === 'dr-gomez') doctorText = 'Dr. Carlos Gómez';

            const dateObj = new Date(dateVal + 'T00:00:00');
            const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const formattedDate = dateObj.toLocaleDateString('es-ES', dateOptions);

            // Populate Final confirmation modal fields
            if (summaryName) summaryName.textContent = nameVal;
            if (summaryService) summaryService.textContent = serviceText;
            if (summaryDoctor) summaryDoctor.textContent = doctorText;
            if (summaryDatetime) summaryDatetime.textContent = `${formattedDate} a las ${timeVal}`;

            // Show Confirmation modal
            openModal();

            // Reset Booking Form states
            bookingForm.reset();
            
            // Clear selections
            servicePills.forEach(p => p.classList.remove('selected'));
            doctorCards.forEach(c => c.classList.remove('selected'));
            document.querySelectorAll('.day-pill').forEach(dp => dp.classList.remove('selected'));
            timeSlots.forEach(s => s.classList.remove('selected'));
            
            selectedServiceInput.value = '';
            selectedDoctorInput.value = 'cualquiera';
            selectedTimeInput.value = '';
            mainDatePicker.value = '';

            // Return to step 1 panel
            step3Div.classList.add('hidden');
            step1Div.classList.remove('hidden');
            updateStepTracker(1);
        });
    }

    const closeElements = [closeModalBtn, closeModalX, closeModalOverlay];
    closeElements.forEach(element => {
        if (element) {
            element.addEventListener('click', closeModal);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && confirmationModal && !confirmationModal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // ==========================================
    // 7. HERO SLIDER CAROUSEL LOGIC
    // ==========================================
    const heroTrack = document.getElementById('hero-slider-track');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDots = document.querySelectorAll('.hero-dot');
    const prevHeroBtn = document.getElementById('prev-hero-btn');
    const nextHeroBtn = document.getElementById('next-hero-btn');
    const heroSection = document.getElementById('inicio');

    let currentHeroIndex = 0;
    const totalHeroSlides = heroSlides.length;
    let heroAutoplayTimer = null;

    function updateHeroSlider() {
        if (!heroTrack) return;
        
        // Move track
        heroTrack.style.transform = `translateX(-${currentHeroIndex * 100}%)`;
        
        // Update dots styling
        heroDots.forEach((dot, idx) => {
            if (idx === currentHeroIndex) {
                dot.classList.add('bg-brand-600', 'w-6');
                dot.classList.remove('bg-slate-300', 'w-3');
            } else {
                dot.classList.add('bg-slate-300', 'w-3');
                dot.classList.remove('bg-brand-600', 'w-6');
            }
        });
    }

    function nextHeroSlide() {
        currentHeroIndex = (currentHeroIndex + 1) % totalHeroSlides;
        updateHeroSlider();
    }

    function prevHeroSlide() {
        currentHeroIndex = (currentHeroIndex - 1 + totalHeroSlides) % totalHeroSlides;
        updateHeroSlider();
    }

    function startHeroAutoplay() {
        stopHeroAutoplay(); // clear existing
        heroAutoplayTimer = setInterval(nextHeroSlide, 6000); // 6 seconds auto rotation
    }

    function stopHeroAutoplay() {
        if (heroAutoplayTimer) {
            clearInterval(heroAutoplayTimer);
            heroAutoplayTimer = null;
        }
    }

    // Bind event listeners for arrows
    if (prevHeroBtn) {
        prevHeroBtn.addEventListener('click', () => {
            prevHeroSlide();
            startHeroAutoplay(); // reset autoplay timer on interaction
        });
    }

    if (nextHeroBtn) {
        nextHeroBtn.addEventListener('click', () => {
            nextHeroSlide();
            startHeroAutoplay(); // reset autoplay timer on interaction
        });
    }

    // Bind event listeners for dots
    heroDots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            currentHeroIndex = idx;
            updateHeroSlider();
            startHeroAutoplay(); // reset autoplay timer on interaction
        });
    });

    // Touch/Swipe compatibility for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    if (heroSection) {
        heroSection.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopHeroAutoplay();
        }, { passive: true });

        heroSection.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleHeroSwipe();
            startHeroAutoplay();
        }, { passive: true });

        // Pause autoplay on mouse hover (desktop)
        heroSection.addEventListener('mouseenter', stopHeroAutoplay);
        heroSection.addEventListener('mouseleave', startHeroAutoplay);
    }

    function handleHeroSwipe() {
        const threshold = 50; // swipe minimum distance
        if (touchStartX - touchEndX > threshold) {
            nextHeroSlide(); // swipe left -> next slide
        } else if (touchEndX - touchStartX > threshold) {
            prevHeroSlide(); // swipe right -> prev slide
        }
    }

    // Initialize Hero Slider
    if (totalHeroSlides > 0) {
        updateHeroSlider();
        startHeroAutoplay();
    }
});
