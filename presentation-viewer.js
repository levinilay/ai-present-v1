// Presentation Viewer
let currentSlideIndex = 0;
let presentationData = null;

document.addEventListener('DOMContentLoaded', function() {
    // Load presentation from localStorage
    const savedPresentation = localStorage.getItem('currentPresentation');
    if (!savedPresentation) {
        alert('No presentation found. Redirecting to dashboard.');
        window.location.href = 'dashboard.html';
        return;
    }

    presentationData = JSON.parse(savedPresentation);
    renderPresentation();
    setupNavigation();
    setupThumbnails();
    setupControls();
});

function renderPresentation() {
    const slideContainer = document.getElementById('slideContainer');
    const titleEl = document.getElementById('presentationTitle');
    const totalSlidesEl = document.getElementById('totalSlides');
    
    if (!presentationData || !presentationData.slides) {
        return;
    }

    titleEl.textContent = presentationData.title || 'Presentation';
    totalSlidesEl.textContent = presentationData.slides.length;

    slideContainer.innerHTML = '';

    presentationData.slides.forEach((slide, index) => {
        const slideElement = createSlideElement(slide, index);
        slideContainer.appendChild(slideElement);
    });

    updateSlidePosition();
}

function createSlideElement(slide, index) {
    const slideDiv = document.createElement('div');
    slideDiv.className = 'presentation-slide';
    
    if (index === 0) {
        slideDiv.classList.add('slide-title');
        const imageHtml = slide.imageUrl ? `<img src="${slide.imageUrl}" alt="${slide.title}" class="slide-image" />` : '';
        slideDiv.innerHTML = `
            ${imageHtml}
            <h1>${slide.title || presentationData.title}</h1>
            ${slide.content ? `<p>${formatContent(slide.content, true)}</p>` : ''}
            ${slide.speakerNotes ? `<div class="speaker-notes" style="display: none;"><strong>Speaker Notes:</strong> ${slide.speakerNotes}</div>` : ''}
        `;
    } else {
        const imageHtml = slide.imageUrl ? `<img src="${slide.imageUrl}" alt="${slide.title}" class="slide-image" />` : '';
        slideDiv.innerHTML = `
            <h2>${slide.title}</h2>
            ${imageHtml}
            <div class="slide-content">
                ${createSlideContent(slide)}
            </div>
            ${slide.speakerNotes ? `<div class="speaker-notes" style="display: none;"><strong>Speaker Notes:</strong> ${slide.speakerNotes}</div>` : ''}
            <div class="slide-footer">
                <span>${presentationData.title}</span>
                <span>Slide ${index + 1}</span>
            </div>
        `;
    }

    return slideDiv;
}

function createSlideContent(slide) {
    let html = '';

    // Main content
    if (slide.content) {
        const content = formatContent(slide.content);
        html += `<div class="content-section">${content}</div>`;
    }

    // Visual elements placeholder
    if (slide.visualElements && slide.visualElements.length > 0) {
        html += `<div class="visual-placeholder">
            <div>${slide.visualElements.join(' • ')}</div>
        </div>`;
    }

    // Key points box
    if (slide.keyPoints && slide.keyPoints.length > 0) {
        html += `<div class="key-points-box">
            <h4>Key Points</h4>
            <ul>
                ${slide.keyPoints.map(point => `<li>${point}</li>`).join('')}
            </ul>
        </div>`;
    }

    return html;
}

function formatContent(content, isTitle = false) {
    if (isTitle) {
        return content.split('\n')[0];
    }

    // Split by lines and format
    const lines = content.split('\n').filter(line => line.trim());
    let html = '';

    lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
            // It's a bullet point
            const text = trimmed.substring(1).trim();
            if (!html.includes('<ul class="bullet-list">')) {
                html += '<ul class="bullet-list">';
            }
            html += `<li>${text}</li>`;
        } else if (trimmed.length > 0) {
            // Close bullet list if open
            if (html.includes('<ul class="bullet-list">') && !html.includes('</ul>')) {
                html += '</ul>';
            }
            // Regular paragraph
            html += `<p class="paragraph">${trimmed}</p>`;
        }
    });

    // Close bullet list if still open
    if (html.includes('<ul class="bullet-list">') && !html.includes('</ul>')) {
        html += '</ul>';
    }

    return html || `<p class="paragraph">${content}</p>`;
}

function setupNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentSlideEl = document.getElementById('currentSlide');

    prevBtn.addEventListener('click', () => {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            updateSlidePosition();
            updateCurrentSlide();
            updateThumbnails();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSlideIndex < presentationData.slides.length - 1) {
            currentSlideIndex++;
            updateSlidePosition();
            updateCurrentSlide();
            updateThumbnails();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
            e.preventDefault();
            nextBtn.click();
        } else if (e.key === 'Home') {
            currentSlideIndex = 0;
            updateSlidePosition();
            updateCurrentSlide();
            updateThumbnails();
        } else if (e.key === 'End') {
            currentSlideIndex = presentationData.slides.length - 1;
            updateSlidePosition();
            updateCurrentSlide();
            updateThumbnails();
        }
    });

    updateCurrentSlide();
}

function updateSlidePosition() {
    const slideContainer = document.getElementById('slideContainer');
    const slideWidth = 1123 + 40; // slide width + gap
    const offset = -currentSlideIndex * slideWidth;
    slideContainer.style.transform = `translateX(${offset}px)`;
}

function setupThumbnails() {
    const thumbnailsContainer = document.getElementById('slideThumbnails');
    
    presentationData.slides.forEach((slide, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail';
        if (index === 0) thumbnail.classList.add('active');
        
        thumbnail.innerHTML = `
            <div class="thumbnail-content">
                <div style="font-weight: bold; margin-bottom: 5px;">${slide.title}</div>
                <div style="font-size: 8px;">${slide.content.substring(0, 50)}...</div>
            </div>
        `;
        
        thumbnail.addEventListener('click', () => {
            currentSlideIndex = index;
            updateSlidePosition();
            updateCurrentSlide();
            updateThumbnails();
        });
        
        thumbnailsContainer.appendChild(thumbnail);
    });
}

function updateThumbnails() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumb, index) => {
        if (index === currentSlideIndex) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

function updateCurrentSlide() {
    const currentSlideEl = document.getElementById('currentSlide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (currentSlideEl) {
        currentSlideEl.textContent = currentSlideIndex + 1;
    }
    if (prevBtn) {
        prevBtn.disabled = currentSlideIndex === 0;
    }
    if (nextBtn) {
        nextBtn.disabled = currentSlideIndex === presentationData.slides.length - 1;
    }
}

function setupControls() {
    const backBtn = document.getElementById('backBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const exportBtn = document.getElementById('exportBtn');
    const container = document.querySelector('.presentation-viewer-container');

    backBtn.addEventListener('click', () => {
        window.location.href = 'dashboard.html';
    });

    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            container.requestFullscreen().catch(err => {
                console.error('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    });

    exportBtn.addEventListener('click', () => {
        window.print();
    });

    // Update fullscreen icon
    document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement) {
            container.classList.add('fullscreen');
        } else {
            container.classList.remove('fullscreen');
        }
    });
}
