// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Show Admin Panel (Password protected - sirf tuhi dekh sake)
function showAdminPanel() {
    const password = prompt('Enter Admin Password:');
    if (password === 'anurag123') { // Change this password
        document.getElementById('adminPanel').style.display = 'block';
    }
}

// Portfolio Redirect
function redirectToPortfolio(category) {
    const portfolioContent = document.getElementById('portfolio-content');
    const categoryNames = {
        'motion-graphics': 'Motion Graphics',
        'video-editing': 'Video Editing', 
        'photo-editing': 'Photo Editing',
        '3d-reels': '3D Reels'
    };
    
    portfolioContent.innerHTML = `
        <div class="portfolio-grid">
            <h3>${categoryNames[category]} by Anurag Editor C.G.</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">
                <div class="portfolio-item">
                    <iframe width="100%" height="200" src="https://www.youtube.com/embed/YOUR_VIDEO_ID_1" frameborder="0" allowfullscreen></iframe>
                    <p>Project 1 - Client Name</p>
                </div>
                <div class="portfolio-item">
                    <iframe width="100%" height="200" src="https://www.youtube.com/embed/YOUR_VIDEO_ID_2" frameborder="0" allowfullscreen></iframe>
                    <p>Project 2 - Brand Logo</p>
                </div>
            </div>
        </div>
    `;
    document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
}

// Posts System
let posts = JSON.parse(localStorage.getItem('posts')) || [];
let postId = localStorage.getItem('postId') || 0;

function loadPosts() {
    const feed = document.getElementById('postsFeed');
    feed.innerHTML = '';
    
    posts.forEach(post => {
        const postElement = createPostElement(post);
        feed.appendChild(postElement);
    });
}

function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.innerHTML = `
        <img src="${post.media[0]}" class="post-media" alt="${post.caption}" onerror="this.src='https://via.placeholder.com/400x250/ff6b6b/ffffff?text=Anurag+Editor+C.G.'">
        <div class="post-content">
            <div class="post-caption">${post.caption}</div>
            <div class="post-actions">
                <div class="action-buttons">
                    <i class="far fa-heart ${post.likes > 0 ? 'liked' : ''}" onclick="toggleLike(this)"> ${post.likes}</i>
                    <i class="far fa-comment" onclick="toggleComments(this)"> ${post.comments.length}</i>
                    <i class="far fa-share-square"> ${post.shares}</i>
                </div>
                <span class="post-time">${getTimeAgo(post.date)}</span>
            </div>
            <div class="comments-section" id="comments-${post.id}" style="display:none;">
                ${post.comments.map(comment => `<div class="comment">${comment}</div>`).join('')}
                <div class="comment-input">
                    <input type="text" placeholder="Add comment..." onkeypress="addComment(event, ${post.id})">
                    <button onclick="addComment(null, ${post.id})">Post</button>
                </div>
            </div>
        </div>
    `;
    return postDiv;
}

function addPost() {
    const mediaInput = document.getElementById('postMedia');
    const caption = document.getElementById('postCaption').value;
    const category = document.getElementById('postCategory').value;
    
    if (mediaInput.files.length === 0 || !caption) {
        alert('Please select media and add caption!');
        return;
    }
    
    const mediaUrls = Array.from(mediaInput.files).map(file => URL.createObjectURL(file));
    const newPost = {
        id: postId++,
        media: mediaUrls,
        caption: caption,
        category: category,
        likes: 0,
        comments: [],
        shares: 0,
        date: new Date().toISOString()
    };
    
    posts.unshift(newPost);
    localStorage.setItem('posts', JSON.stringify(posts));
    localStorage.setItem('postId', postId);
    
    document.getElementById('postCaption').value = '';
    mediaInput.value = '';
    loadPosts();
    alert('✅ Post added successfully by Anurag Editor C.G.!');
}

function toggleLike(icon) {
    const count = parseInt(icon.textContent);
    icon.classList.toggle('liked');
    icon.textContent = icon.classList.contains('liked') ? count + 1 : count - 1;
}

function toggleComments(icon) {
    const postId = icon.closest('.post').querySelector('.comments-section').id.split('-')[1];
    const commentsSection = document.getElementById(`comments-${postId}`);
    commentsSection.style.display = commentsSection.style.display === 'none' ? 'block' : 'none';
}

function addComment(event, postId) {
    if (event && event.key !== 'Enter') return;
    const input = event ? event.target : document.querySelector(`#comments-${postId} input`);
    const comment = input.value.trim();
    if (comment) {
        // Add comment logic here
        input.value = '';
    }
}

function getTimeAgo(date) {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return minutes === 0 ? 'Just now' : `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return '1d ago';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadPosts();
    // Uncomment this line to show admin panel
    // showAdminPanel();
});