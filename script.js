document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.carousel-track');
    const brandItems = document.querySelectorAll('.brand-item');

    // Configuration
    const itemHeight = 300; // Height of each brand item in pixels
    const totalItems = brandItems.length / 2; // We have duplicates
    const animationDuration = 18000; // 18 seconds in milliseconds
    const transitionSpeed = itemHeight * totalItems; // Total distance to scroll

    let currentPosition = 0;
    let animationFrameId = null;
    let isPaused = false;
    let lastTimestamp = 0;

    // Calculate pixels per millisecond
    const pixelsPerMs = transitionSpeed / animationDuration;

    // Smooth animation using requestAnimationFrame
    function animate(timestamp) {
        if (!lastTimestamp) lastTimestamp = timestamp;
        const deltaTime = timestamp - lastTimestamp;
        lastTimestamp = timestamp;

        if (!isPaused) {
            currentPosition += pixelsPerMs * deltaTime;

            // Reset position for seamless loop
            if (currentPosition >= transitionSpeed) {
                currentPosition = 0;
            }

            track.style.transform = `translateY(-${currentPosition}px)`;
        }

        animationFrameId = requestAnimationFrame(animate);
    }

    // Start animation
    animationFrameId = requestAnimationFrame(animate);

    // Pause on hover
    track.addEventListener('mouseenter', () => {
        isPaused = true;
    });

    track.addEventListener('mouseleave', () => {
        isPaused = false;
        lastTimestamp = 0; // Reset timestamp to avoid jumps
    });

    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Reset animation on resize
            currentPosition = 0;
            lastTimestamp = 0;
        }, 250);
    });

    // Clean up on page unload
    window.addEventListener('beforeunload', () => {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
    });

    // Add smooth entry animation
    track.style.opacity = '0';
    setTimeout(() => {
        track.style.transition = 'opacity 0.5s ease';
        track.style.opacity = '1';
    }, 100);
});
