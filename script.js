// Initialize Lucide Icons
lucide.createIcons();

// --- Header Scroll Effect ---
const header = document.getElementById('main-header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// --- Mock Data for New Releases ---
const mockNewReleases = [
    {
        id: 1,
        title: "Pahlawan",
        imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 2,
        title: "Dany Beler",
        imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 3,
        title: "Kriminal",
        imageUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 4,
        title: "Stand Up Special",
        imageUrl: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 5,
        title: "Comedy Night",
        imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 6,
        title: "The Laugh Factory",
        imageUrl: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
];

// --- Render Mock Data ---
const carouselTrack = document.getElementById('new-release-track');

function renderNewReleases() {
    // Clear track just in case
    carouselTrack.innerHTML = '';

    mockNewReleases.forEach(item => {
        // Create card container
        const card = document.createElement('div');
        card.className = 'content-card';

        // Create image
        const img = document.createElement('img');
        img.src = item.imageUrl;
        img.alt = item.title;

        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'card-overlay';
        
        const title = document.createElement('h3');
        title.textContent = item.title;
        
        overlay.appendChild(title);

        // Assemble card
        card.appendChild(img);
        card.appendChild(overlay);

        // Add to track
        carouselTrack.appendChild(card);
    });
}

// Call render function on load
document.addEventListener('DOMContentLoaded', renderNewReleases);

// --- Horizontal Scroll with Mouse Wheel (Optional Enhancement) ---
carouselTrack.addEventListener('wheel', (evt) => {
    evt.preventDefault();
    carouselTrack.scrollLeft += evt.deltaY;
});
