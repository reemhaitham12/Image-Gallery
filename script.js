/**
 * Image Gallery JavaScript Logic
 * Easily edit the 'images' array below to add or remove pictures.
 */

// Image data collection - Replace these URLs with your own images if needed
const images = [
    {
        src: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=1600&auto=format&fit=crop",
        thumb: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=600&auto=format&fit=crop",
        alt: "Majestic Mountain Peaks at Sunset"
    },
    {
        src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1600&auto=format&fit=crop",
        thumb: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=600&auto=format&fit=crop",
        alt: "Serene Forest Pathway"
    },
    {
        src: "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?q=80&w=1600&auto=format&fit=crop",
        thumb: "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?q=80&w=600&auto=format&fit=crop",
        alt: "Golden Hour Landscape View"
    },
    {
        src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
        thumb: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=600&auto=format&fit=crop",
        alt: "Beautiful Nature Panorama"
    },
    {
        src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1600&auto=format&fit=crop",
        thumb: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=600&auto=format&fit=crop",
        alt: "Misty Nature Landscape"
    },
    {
        src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1600&auto=format&fit=crop",
        thumb: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=600&auto=format&fit=crop",
        alt: "Lush Green Valley Landscape"
    }
];

// Wait for the DOM to fully load before running script
document.addEventListener('DOMContentLoaded', () => {
    // Select elements from the DOM
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('close-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    let currentIndex = 0; // Keep track of currently viewed image

    /**
     * Dynamically generates the gallery items and appends them to the grid
     */
    function renderGallery() {
        // Clear grid first (useful if re-rendering)
        galleryGrid.innerHTML = '';

        images.forEach((img, index) => {
            // Create container for the gallery item
            const item = document.createElement('div');
            item.className = 'gallery-item';
            
            // Populate HTML structure inside the item
            item.innerHTML = `
                <img src="${img.thumb}" alt="${img.alt}" loading="lazy">
                <div class="overlay">
                    <span class="overlay-text">${img.alt}</span>
                </div>
            `;
            
            // Add click event to open this specific image in lightbox
            item.addEventListener('click', () => openLightbox(index));
            
            // Add item to the grid
            galleryGrid.appendChild(item);
        });
    }

    /**
     * Opens the lightbox modal showing the image at the specified index
     */
    function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent(false); // don't animate opacity on initial open, CSS handles modal fade in
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    /**
     * Closes the lightbox modal
     */
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore background scrolling
    }

    /**
     * Updates the image source and caption in the lightbox
     * @param {boolean} animate - Whether to apply a crossfade animation
     */
    function updateLightboxContent(animate = true) {
        const img = images[currentIndex];
        
        if (animate) {
            // Fade out current image
            lightboxImg.style.opacity = '0';
            
            // Wait for fade out to complete before changing source
            setTimeout(() => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightboxCaption.textContent = img.alt;
                
                // Fade back in once new image loads
                lightboxImg.onload = () => {
                    lightboxImg.style.opacity = '1';
                };
            }, 200); // 200ms matches a quick, snappy transition
        } else {
            // Direct update without crossfade
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCaption.textContent = img.alt;
            lightboxImg.style.opacity = '1';
        }
    }

    // Set initial transition styles on lightbox image for crossfading
    lightboxImg.style.transition = 'opacity 0.2s ease-in-out';

    /**
     * Navigate to the previous image in the array
     */
    function showPrev() {
        // Use modulo arithmetic to wrap around to the end of the array if at the beginning
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightboxContent(true);
    }

    /**
     * Navigate to the next image in the array
     */
    function showNext() {
        // Use modulo arithmetic to wrap around to the beginning if at the end
        currentIndex = (currentIndex + 1) % images.length;
        updateLightboxContent(true);
    }

    // --- Event Listeners ---

    // Close button click
    closeBtn.addEventListener('click', closeLightbox);

    // Previous/Next button clicks
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent click from bubbling up to the lightbox background
        showPrev();
    });
    
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });

    // Click outside the image to close the lightbox
    lightbox.addEventListener('click', (e) => {
        // Close if the user clicked the dark background or the content container itself (not the image)
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Keyboard navigation (Escape to close, Arrows to navigate)
    document.addEventListener('keydown', (e) => {
        // Only trigger if lightbox is currently open
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrev();
                break;
            case 'ArrowRight':
                showNext();
                break;
        }
    });

    // Initialize the gallery on load
    renderGallery();
});
