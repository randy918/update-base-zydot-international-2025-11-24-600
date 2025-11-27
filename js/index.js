document.addEventListener('DOMContentLoaded', function() {
    var clickableDiv = document.getElementById('clickableDiv');
    if (clickableDiv) {
        clickableDiv.addEventListener('click', function() {
            window.location.href = '/ultimate-blend.html';
        });
    }

    var clickableDiv3 = document.getElementById('clickableDiv__3');
    if (clickableDiv3) {
        clickableDiv3.addEventListener('click', function() {
            window.location.href = '/ultra-clean.html';
        });
    }

    var clickableDiv2 = document.getElementById('clickableDiv__2');
    if (clickableDiv2) {
        clickableDiv2.addEventListener('click', function() {
            window.location.href = '/index.html';
        });
    }

    // Swiper video click simulation
    var heroVideo = document.querySelector('.image__container video');
    if (heroVideo) {
        // 8 segments, all go to www.zydot.com for now
        var urls = [
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html'
        ];
        heroVideo.addEventListener('click', function() {
            var duration = heroVideo.duration;
            if (!duration || isNaN(duration)) return;
            var segmentLength = duration / 8;
            var currentTime = heroVideo.currentTime;
            var index = Math.floor(currentTime / segmentLength);
            if (index < 0) index = 0;
            if (index > 7) index = 7;
            window.location.href = urls[index];
        });
    }

    //!  ████████████████████████████████████  FILTER ARRAY 
    const flexLink3 = document.querySelector('.header__flex-item3');
    if (flexLink3) {
        flexLink3.addEventListener('click', () => {
            window.location.href = "/faq.html";
        });
    }

    const flexLinkLogo = document.querySelector('.header__item-1b');
    if (flexLinkLogo) {
        flexLinkLogo.addEventListener('click', () => {
            window.location.href = "/index.html";
        });
    }

    // Canvas fade effect for video
    var video = document.querySelector('.image__container video');
    if (video) {
        var canvas;
        var running = true;

        const setupCanvas = () => {
            if (canvas) return; // Already setup

            // Create canvas
            canvas = document.createElement('canvas');
            canvas.style.width = '100%';
            canvas.style.height = 'auto';
            canvas.style.display = 'block';
            canvas.style.objectFit = 'cover';
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            video.parentNode.insertBefore(canvas, video);
            video.style.display = 'none';

            // Ensure video plays for canvas rendering
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            video.play().catch(e => console.error("Video play failed:", e));
            drawFrame();
        };

        function drawFrame() {
            if (!running) return;
            var ctx = canvas.getContext('2d');
            // Resize canvas if video size changes
            if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            // Draw fade mask
            var fadeSize = Math.round(canvas.width * 0.04); // left/right
            var fadeSizeY = Math.round(canvas.height * 0.08); // top/bottom
            // Top
            var grad = ctx.createLinearGradient(0, 0, 0, fadeSizeY);
            grad.addColorStop(0, 'rgba(255,255,255,1)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, canvas.width, fadeSizeY);
            // Bottom
            grad = ctx.createLinearGradient(0, canvas.height - fadeSizeY, 0, canvas.height);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(1, 'rgba(255,255,255,1)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, canvas.height - fadeSizeY, canvas.width, fadeSizeY);
            // Left
            grad = ctx.createLinearGradient(0, 0, fadeSize, 0);
            grad.addColorStop(0, 'rgba(255,255,255,1)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, fadeSize, canvas.height);
            // Right
            grad = ctx.createLinearGradient(canvas.width - fadeSize, 0, canvas.width, 0);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(1, 'rgba(255,255,255,1)');
            ctx.fillStyle = grad;
            ctx.fillRect(canvas.width - fadeSize, 0, fadeSize, canvas.height);
            ctx.globalCompositeOperation = 'source-over';
            requestAnimationFrame(drawFrame);
        }

        // Wait for video metadata to be loaded before setting up the canvas
        if (video.readyState >= 1) { // HAVE_METADATA
            setupCanvas();
        } else {
            video.addEventListener('loadedmetadata', setupCanvas);
        }

        video.addEventListener('play', () => { running = true; drawFrame(); });
        video.addEventListener('pause', () => { running = false; });
        video.addEventListener('ended', () => { running = false; });

        // 8 clickable segment URLs
        var urls = [
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html'
        ];
        canvas.addEventListener('click', function() {
            var duration = video.duration;
            if (!duration || isNaN(duration)) return;
            var segmentLength = duration / 8;
            var currentTime = video.currentTime;
            var index = Math.floor(currentTime / segmentLength);
            if (index < 0) index = 0;
            if (index > 7) index = 7;
            window.location.href = urls[index];
        });
    }

    // Modal functionality for clickable images
    const clickableImages = document.querySelectorAll('.clickable-image');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalClose = document.querySelector('.instructions-modal-close');
    const modalOverlay = document.querySelector('.instructions-modal-overlay');

    if (clickableImages.length > 0 && modal && modalImage) {
        // Function to open modal
        function openModal(img) {
            modalImage.src = img.src;
            modalImage.alt = img.alt;
            
            // Find the title from the sibling instructions-label
            const instructionsImage = img.closest('.instructions-image');
            const label = instructionsImage ? instructionsImage.querySelector('.instructions-label') : null;
            if (modalTitle && label) {
                modalTitle.textContent = label.textContent;
            }
            
            modal.classList.add('show');
            
            // Only disable body scroll on mobile devices and tablets
            const isMobileOrTablet = window.innerWidth <= 1024 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            if (isMobileOrTablet) {
                document.body.style.overflow = 'hidden';
            }
            
            // Ensure modal image allows right-click for desktop users
            modalImage.oncontextmenu = function(e) {
                // Allow right-click context menu on desktop
                return true;
            };
            
            // iPad-specific fixes
            if (/iPad/.test(navigator.userAgent)) {
                modal.style.paddingBottom = '50px';
                // Force reflow on iPad Safari
                modal.offsetHeight;
            }
        }

        // Add click listeners to all clickable images
        clickableImages.forEach(function(img, index) {
            // Standard click event - only prevent default on left click
            img.addEventListener('click', function(e) {
                // Only handle left mouse button (button 0), allow right-click for context menu
                if (e.button === 0 || e.button === undefined) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Get the image title from the sibling instructions-label
                    const instructionsImage = this.closest('.instructions-image');
                    const label = instructionsImage ? instructionsImage.querySelector('.instructions-label') : null;
                    const imageTitle = label ? label.textContent.trim() + ' Instructions' : 'Product Instructions';
                    
                    // Use the enlargeImage function (same as Enlarge button)
                    enlargeImage(this.src, imageTitle);
                }
            });
            
            // Touch events for iPad Chrome compatibility - only on touch devices
            if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
                img.addEventListener('touchstart', function(e) {
                    this.touched = true;
                });
                
                img.addEventListener('touchend', function(e) {
                    if (this.touched) {
                        e.preventDefault();
                        e.stopPropagation();
                        
                        // Get the image title from the sibling instructions-label
                        const instructionsImage = this.closest('.instructions-image');
                        const label = instructionsImage ? instructionsImage.querySelector('.instructions-label') : null;
                        const imageTitle = label ? label.textContent.trim() + ' Instructions' : 'Product Instructions';
                        
                        // Use the enlargeImage function (same as Enlarge button)
                        enlargeImage(this.src, imageTitle);
                        this.touched = false;
                    }
                });
                
                // Add touch-specific styles only for touch devices
                img.style.touchAction = 'manipulation';
                img.style.webkitTouchCallout = 'none';
                img.style.webkitUserSelect = 'none';
            }
            
            // Add cursor pointer for all devices
            img.style.cursor = 'pointer';
        });

        // Function to close modal
        function closeModal() {
            modal.classList.remove('show');
            
            // Only restore body scroll if it was disabled
            const isMobileOrTablet = window.innerWidth <= 1024 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            if (isMobileOrTablet) {
                document.body.style.overflow = 'auto';
            }
            
            // Clear iPad-specific styles
            if (/iPad/.test(navigator.userAgent)) {
                modal.style.paddingBottom = '';
            }
        }

        // Close modal when clicking close button
        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
            
            // Touch events only for touch devices
            if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
                modalClose.addEventListener('touchend', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    closeModal();
                });
            }
        }

        // Print button functionality
        const modalPrint = document.getElementById('modalPrint');
        if (modalPrint) {
            // Debug: Ensure button is visible and properly styled
            modalPrint.style.display = 'flex';
            modalPrint.style.visibility = 'visible';
            modalPrint.style.backgroundColor = '#007acc';
            modalPrint.style.width = '40px';
            modalPrint.style.height = '40px';
            modalPrint.style.borderRadius = '50%';
            modalPrint.style.cursor = 'pointer';
            modalPrint.style.pointerEvents = 'auto';
            
            // Multiple event listeners for better compatibility
            modalPrint.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                printModalImage();
            });
            
            modalPrint.addEventListener('mousedown', function(e) {
                e.preventDefault();
                e.stopPropagation();
            });
            
            modalPrint.addEventListener('mouseup', function(e) {
                e.preventDefault();
                e.stopPropagation();
                printModalImage();
            });
            
            // Touch events for mobile devices
            if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
                modalPrint.addEventListener('touchstart', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                });
                
                modalPrint.addEventListener('touchend', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    printModalImage();
                });
            }
            
            // Prevent text selection on the button
            modalPrint.onselectstart = function() { return false; };
            modalPrint.ondragstart = function() { return false; };
        }

        // Print function for modal image - Hybrid approach for Mac/PC compatibility
        function printModalImage() {
            if (!modalImage || !modalImage.src) return;
            
            const imageUrl = modalImage.src;
            const title = modalTitle ? modalTitle.textContent : 'Zydot Instructions';
            
            // Detect Windows - use completely different approach
            const isWindows = navigator.platform.indexOf('Win') > -1;
            const isEdge = navigator.userAgent.indexOf('Edg') > -1;
            
            if (isWindows) {
                // Windows approach: Navigate to a dedicated print page (not a popup/modal)
                console.log('Windows detected - using navigation approach');
                
                // Create a temporary form to POST the image data to a new page
                const form = document.createElement('form');
                form.method = 'POST';
                form.action = 'data:text/html;charset=utf-8,' + encodeURIComponent(`
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>${title}</title>
                        <style>
                            body { margin: 0; padding: 20px; text-align: center; font-family: Arial; background: white; }
                            h1 { color: #333; margin-bottom: 20px; }
                            .print-area { text-align: center; margin: 20px 0; }
                            img { max-width: 90%; max-height: 80vh; height: auto; border: 1px solid #ddd; }
                            .print-btn { 
                                background: #007acc; color: white; border: none; padding: 15px 30px; 
                                font-size: 18px; border-radius: 5px; cursor: pointer; margin: 20px;
                            }
                            .print-btn:hover { background: #005fa3; }
                            .instructions { 
                                background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; 
                                margin: 20px auto; max-width: 600px; border-radius: 5px;
                            }
                            @media print { 
                                body { margin: 0; padding: 0; }
                                .print-btn, .instructions { display: none !important; }
                                img { border: none; max-width: 100%; max-height: 100vh; }
                            }
                        </style>
                    </head>
                    <body>
                        <h1>${title}</h1>
                        <div class="instructions">
                            <strong>Windows Print Instructions:</strong><br>
                            Click the blue "Print" button below, or press <strong>Ctrl + P</strong> on your keyboard.
                        </div>
                        <button class="print-btn" onclick="window.print()">🖨️ Print This Image</button>
                        <div class="print-area">
                            <img src="${imageUrl}" alt="${title}" onload="console.log('Image loaded for printing')" />
                        </div>
                        <button class="print-btn" onclick="window.print()">🖨️ Print This Image</button>
                        <script>
                            // Keyboard shortcut
                            document.addEventListener('keydown', function(e) {
                                if (e.ctrlKey && e.key === 'p') {
                                    e.preventDefault();
                                    window.print();
                                }
                            });
                            
                            // Auto-focus for immediate keyboard access
                            window.focus();
                        </script>
                    </body>
                    </html>
                `);
                form.target = '_blank';
                form.style.display = 'none';
                document.body.appendChild(form);
                
                // Submit the form to open in new tab (not a popup - just navigation)
                form.submit();
                document.body.removeChild(form);
                
            } else {
                // Mac/Non-Windows approach: Keep the existing modal popup method that works perfectly
                console.log('Mac/Non-Windows detected - using popup approach');
                
                const simpleHTML = `<!DOCTYPE html>
<html>
<head>
    <title>${title}</title>
    <style>
        body { margin: 20px; text-align: center; font-family: Arial, sans-serif; background: white; }
        h2 { color: #333; margin-bottom: 20px; }
        img { max-width: 90%; max-height: 80vh; height: auto; }
        .status { color: #666; margin: 10px 0; }
        @media print { 
            body { margin: 0; } 
            .status { display: none; }
            img { max-height: 95vh; }
        }
    </style>
</head>
<body>
    <h2>${title}</h2>
    <div class="status" id="status">Loading image...</div>
    <img id="printImg" src="${imageUrl}" alt="${title}" style="display:none;" />
    <script>
        var img = document.getElementById('printImg');
        var status = document.getElementById('status');
        var printed = false;
        
        img.onload = function() {
            status.textContent = 'Image loaded! Printing...';
            img.style.display = 'block';
            setTimeout(function() {
                if (!printed) {
                    printed = true;
                    window.print();
                }
            }, 300);
        };
        
        img.onerror = function() {
            status.textContent = 'Image ready!';
            img.style.display = 'block';
        };
        
        // Show image after a moment regardless
        setTimeout(function() {
            img.style.display = 'block';
        }, 500);
    </script>
</body>
</html>`;

                // Open popup for Mac/other browsers
                try {
                    const newTab = window.open('about:blank', '_blank', 'width=900,height=700,scrollbars=yes');
                    if (newTab) {
                        newTab.document.write(simpleHTML);
                        newTab.document.close();
                        newTab.focus();
                    } else {
                        const dataURL = 'data:text/html,' + encodeURIComponent(simpleHTML);
                        window.open(dataURL, '_blank');
                    }
                } catch (e) {
                    window.open(imageUrl, '_blank');
                }
            }
        }

        // Close modal when clicking overlay
        if (modalOverlay) {
            modalOverlay.addEventListener('click', closeModal);
            
            // Touch events only for touch devices
            if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
                modalOverlay.addEventListener('touchend', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    closeModal();
                });
            }
        }

        // Close modal with escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('show')) {
                closeModal();
            }
        });
    }
});

// Simple direct print function - creates hidden print area without affecting history
function directPrintImage(imageSrc, imageTitle) {
    console.log('Direct print requested for:', imageSrc);
    
    // Remove any existing print area
    const existingPrintArea = document.getElementById('printArea');
    if (existingPrintArea) {
        existingPrintArea.remove();
    }
    
    // Remove any existing print styles
    const existingPrintStyles = document.getElementById('printStyles');
    if (existingPrintStyles) {
        existingPrintStyles.remove();
    }
    
    // Create print styles in head (won't affect history)
    const printStyles = document.createElement('style');
    printStyles.id = 'printStyles';
    printStyles.textContent = `
        @media print {
            body * {
                visibility: hidden !important;
            }
            #printArea, #printArea * {
                visibility: visible !important;
            }
            #printArea {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                height: 100% !important;
                padding: 20px !important;
                background: white !important;
                text-align: center !important;
                z-index: 99999 !important;
            }
            #printTitle {
                color: #333 !important;
                font-size: 24px !important;
                margin-bottom: 20px !important;
                font-family: Arial, sans-serif !important;
                page-break-after: avoid !important;
            }
            #printImg {
                max-width: 90% !important;
                max-height: 80% !important;
                height: auto !important;
                width: auto !important;
                margin: 0 auto !important;
                display: block !important;
                page-break-inside: avoid !important;
            }
        }
    `;
    document.head.appendChild(printStyles);
    
    // Create hidden print area (won't affect history)
    const printArea = document.createElement('div');
    printArea.id = 'printArea';
    printArea.style.cssText = `
        position: fixed;
        top: -9999px;
        left: -9999px;
        width: 100%;
        height: 100%;
        background: white;
        z-index: -1;
    `;
    
    printArea.innerHTML = `
        <h1 id="printTitle">${imageTitle}</h1>
        <img id="printImg" src="${imageSrc}" alt="${imageTitle}" />
    `;
    
    // Add to page
    document.body.appendChild(printArea);
    
    // Wait for image to load, then print
    const printImg = printArea.querySelector('#printImg');
    const doPrint = () => {
        setTimeout(() => {
            window.print();
            // Clean up after printing - delay to ensure print dialog completes
            setTimeout(() => {
                if (printArea && printArea.parentNode) {
                    printArea.parentNode.removeChild(printArea);
                }
                if (printStyles && printStyles.parentNode) {
                    printStyles.parentNode.removeChild(printStyles);
                }
            }, 1000);
        }, 100);
    };
    
    if (printImg.complete && printImg.naturalWidth > 0) {
        doPrint();
    } else {
        printImg.onload = doPrint;
        printImg.onerror = doPrint; // Print anyway if there's an error
        // Fallback timeout
        setTimeout(doPrint, 3000);
    }
}

// Enlarge function - uses existing modal functionality within the same page
function enlargeImage(imageSrc, imageTitle) {
    console.log('Enlarge requested for:', imageSrc);
    
    // Use the existing modal functionality that already works
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    
    if (modal && modalImage && modalTitle) {
        // Set the image and title
        modalImage.src = imageSrc;
        modalImage.alt = imageTitle;
        modalTitle.textContent = imageTitle;
        
        // Show the modal
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Focus the modal for keyboard navigation
        modal.focus();
        
        console.log('Modal opened for enlargement');
    } else {
        console.log('Modal elements not found, using fallback modal');
        
        // Create a simple modal fallback if the main modal isn't available
        const fallbackModal = document.createElement('div');
        fallbackModal.id = 'fallbackModal';
        fallbackModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            flex-direction: column;
        `;
        
        fallbackModal.innerHTML = `
            <div style="position: relative; max-width: 90%; max-height: 90%; text-align: center;">
                <h2 style="color: white; margin-bottom: 20px; font-family: Arial;">${imageTitle}</h2>
                <img src="${imageSrc}" alt="${imageTitle}" style="max-width: 100%; max-height: 70vh; height: auto;" />
                <div style="margin-top: 20px;">
                    <button id="closeModal" style="background: #007acc; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-size: 16px;">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(fallbackModal);
        document.body.style.overflow = 'hidden';
        
        // Close modal functionality
        const closeBtn = fallbackModal.querySelector('#closeModal');
        const closeFallbackModal = () => {
            fallbackModal.remove();
            document.body.style.overflow = '';
        };
        
        closeBtn.addEventListener('click', closeFallbackModal);
        fallbackModal.addEventListener('click', function(e) {
            if (e.target === fallbackModal) {
                closeFallbackModal();
            }
        });
        
        // Escape key to close
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeFallbackModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }
}

// Back button interception system - makes back button work like close button
let modalBackButtonHandler = null;

// Function to check if modal is currently open
function isModalOpen() {
    const modal = document.getElementById('imageModal');
    return modal && modal.classList.contains('show');
}

// Function that mimics the close button behavior
function closeModalLikeButton() {
    const modal = document.getElementById('imageModal');
    if (modal && modal.classList.contains('show')) {
        modal.classList.remove('show');
        
        // Restore body scroll (same logic as close button)
        const isMobileOrTablet = window.innerWidth <= 1024 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isMobileOrTablet) {
            document.body.style.overflow = 'auto';
        }
        
        // Clear iPad-specific styles (same as close button)
        if (/iPad/.test(navigator.userAgent)) {
            modal.style.paddingBottom = '';
        }
        
        console.log('Modal closed via back button interception');
        return true; // Indicates we handled the back button
    }
    return false; // Modal wasn't open, let browser handle normally
}

// Set up back button interception when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add a history entry when modal opens to capture back button
    const originalEnlargeImage = window.enlargeImage;
    
    window.enlargeImage = function(imageSrc, imageTitle) {
        // Call the original function
        originalEnlargeImage(imageSrc, imageTitle);
        
        // Add a history state specifically for modal
        if (window.history && window.history.pushState) {
            window.history.pushState({ modalOpen: true }, '', window.location.href);
        }
    };
    
    // Listen for back button when modal might be open
    window.addEventListener('popstate', function(event) {
        // If modal is open when back is pressed, close it instead of navigating
        if (isModalOpen()) {
            closeModalLikeButton();
            // Push the state back to prevent navigation
            if (window.history && window.history.pushState) {
                window.history.pushState({ modalOpen: false }, '', window.location.href);
            }
        }
    });
});
