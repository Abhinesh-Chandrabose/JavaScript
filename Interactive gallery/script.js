// Select Elements
const thumbnailContainer = document.getElementById('thumbnail-container');
const mainImage = document.getElementById('main-image');

// Function to handle image updates
function updateMainImage(event) {
    // Check if the clicked element is a thumbnail image
    // tagName returns uppercase in HTML
    if (event.target.tagName === 'IMG') {
        // Get the source of the clicked thumbnail
        const newSrc = event.target.getAttribute('src');
        
        // Update the main image source
        mainImage.setAttribute('src', newSrc);
    }
}

// Attach the listener to the parent container using Event Delegation
thumbnailContainer.addEventListener('click', updateMainImage);