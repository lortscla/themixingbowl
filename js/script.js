/* The Mixing Bowl - JavaScript */

/* ===== DROPDOWNS ===== */
function toggleDropdown(id) {
    document.querySelectorAll('.dropdown-menu, .version-dropdown').forEach(function(el) {
        if (el.id !== id) el.classList.remove('open');
    });
    var target = document.getElementById(id);
    if (target) target.classList.toggle('open');
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.header-right') && !e.target.closest('.version-btn')) {
        document.querySelectorAll('.dropdown-menu, .version-dropdown').forEach(function(el) {
            el.classList.remove('open');
        });
    }
    if (!e.target.closest('.comment-bubble') && !e.target.closest('.bubble-popup')) {
        document.querySelectorAll('.bubble-popup').forEach(function(el) { el.remove(); });
    }
});

/* ===== MOBILE MENU ===== */
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
    document.getElementById('mobileBackdrop').classList.toggle('open');
}

function toggleMobileSubmenu() {
    var sub = document.getElementById('mobileAccountSub');
    var arrow = document.getElementById('accountArrow');
    if (sub.style.display === 'none') {
        sub.style.display = 'block';
        arrow.textContent = '\u2014';
    } else {
        sub.style.display = 'none';
        arrow.textContent = '+';
    }
}

/* ===== MOBILE FILTER ===== */
function toggleFilterPanel() {
    var panel = document.getElementById('mobileFilterPanel');
    if (panel) panel.classList.toggle('open');
}

/* ===== SEARCH ===== */
function doSearch() {
    var q = document.getElementById('searchInput').value.trim();
    if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
}

/* ===== URL HELPERS ===== */
function getQueryParam(name) {
    var m = new RegExp('[?&]' + name + '=([^&]*)').exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : null;
}

/* ===== AUTH (replaces PHP sessions, persists in localStorage) ===== */
function isLoggedIn() { return localStorage.getItem('mb_loggedIn') === 'true'; }
function getInitials() { return localStorage.getItem('mb_initials') || 'CL'; }

function loginUser() {
    localStorage.setItem('mb_loggedIn', 'true');
    localStorage.setItem('mb_initials', 'CL');
    window.location.href = 'index.html';
}

function logoutUser() {
    localStorage.removeItem('mb_loggedIn');
    localStorage.removeItem('mb_initials');
    window.location.href = 'index.html';
}

function escapeAttr(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
                    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderAuthUI() {
    var loggedIn = isLoggedIn();
    var initials = getInitials();

    var hr = document.getElementById('headerRight');
    if (hr) {
        if (loggedIn) {
            hr.innerHTML =
                '<button class="user-avatar" onclick="toggleDropdown(\'userDropdown\')">' + escapeAttr(initials) + '</button>' +
                '<div class="dropdown-menu" id="userDropdown">' +
                    '<a href="account.html">Account</a>' +
                    '<a href="#" onclick="logoutUser(); return false;">Log Out</a>' +
                '</div>';
        } else {
            hr.innerHTML =
                '<button class="user-icon-btn" onclick="toggleDropdown(\'userDropdown\')">' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
                '</button>' +
                '<div class="dropdown-menu" id="userDropdown">' +
                    '<a href="#" onclick="loginUser(); return false;">Login</a>' +
                    '<a href="#" onclick="loginUser(); return false;">Register</a>' +
                '</div>';
        }
    }

    var ma = document.getElementById('mobileAccountSection');
    if (ma) {
        if (loggedIn) {
            ma.innerHTML =
                '<div class="mobile-nav-primary" onclick="toggleMobileSubmenu()" style="cursor:pointer;">ACCOUNT <span id="accountArrow" style="float:right;">+</span></div>' +
                '<div id="mobileAccountSub" style="display:none;">' +
                    '<a href="account.html" class="mobile-nav-sub">PROFILE SETTINGS</a>' +
                    '<a href="account.html?tab=privacy" class="mobile-nav-sub">PRIVACY &amp; SECURITY</a>' +
                    '<a href="account.html?tab=notifications" class="mobile-nav-sub">NOTIFICATIONS</a>' +
                    '<a href="account.html?tab=accessibility" class="mobile-nav-sub">ACCESSIBILITY</a>' +
                    '<a href="account.html?tab=management" class="mobile-nav-sub">ACCOUNT MANAGEMENT</a>' +
                    '<a href="account.html?tab=preferences" class="mobile-nav-sub">PREFERENCES</a>' +
                '</div>' +
                '<a href="#" onclick="logoutUser(); return false;" class="mobile-nav-primary">LOG OUT</a>';
        } else {
            ma.innerHTML =
                '<a href="#" onclick="loginUser(); return false;" class="mobile-nav-primary">LOGIN</a>' +
                '<a href="#" onclick="loginUser(); return false;" class="mobile-nav-primary">REGISTER</a>';
        }
    }
}

/* ===== RECIPE CARD RENDERING (replaces renderRecipeCard in PHP) ===== */
function recipeCardHTML(recipe) {
    var id = recipe.id || 0;
    var title = recipe.title || 'Untitled';
    var image = recipe.image || '';
    var stars = recipe.stars || 0;
    var ratingCount = recipe.rating_count || 0;
    var showStars = recipe.show_stars || false;
    var comments = (recipe.comments != null) ? recipe.comments : (Math.floor(Math.random() * 76) + 5);
    var version = (recipe.version != null) ? recipe.version : (Math.floor(Math.random() * 5) + 1);

    var colors = ['#8a7a6a','#7a9a6d','#8b6b50','#6d8a9a','#9a7a6d','#8a8a60','#7a6d8a','#6d9a8a','#9a6d7a','#6d7a9a'];
    var bg = colors[id % colors.length];

    var starsHTML = '';
    for (var i = 1; i <= 5; i++) {
        starsHTML += '<span class="star ' + (i <= stars ? 'filled' : '') + '">&#9733;</span>';
    }
    var ratingHTML = ratingCount ? '<span class="rating-count">(' + Number(ratingCount).toLocaleString() + ')</span>' : '';

    return '' +
    '<div class="recipe-card" data-recipe-id="' + id + '" onclick="openRecipeModal(' + id + ')">' +
        '<div class="card-image" style="background-color:' + bg + '">' +
            (image ? '<img src="' + escapeAttr(image) + '" alt="' + escapeAttr(title) + '">' : '') +
        '</div>' +
        '<div class="card-stars"' + (showStars ? '' : ' style="visibility:hidden"') + '>' +
            starsHTML + ratingHTML +
        '</div>' +
        '<div class="card-bottom">' +
            '<span class="card-title">' + escapeAttr(title) + '</span>' +
            '<div class="card-icons">' +
                '<button class="card-icon-comment" title="Comments" onclick="event.stopPropagation(); openRecipeModal(' + id + ')">' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
                    '<span class="count">' + comments + '</span>' +
                '</button>' +
                '<span class="card-icon-version">V' + version + '</span>' +
                '<button class="card-icon-heart" title="Like" data-id="' + id + '" onclick="event.stopPropagation(); toggleHeart(this);">' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
                '</button>' +
            '</div>' +
        '</div>' +
    '</div>';
}

function renderRecipeCards(containerId, recipes) {
    var c = document.getElementById(containerId);
    if (!c) return;
    c.innerHTML = recipes.map(recipeCardHTML).join('');
    applyLikedHearts();
}

/* ===== HEARTS (persist during session) ===== */
var likedRecipes = JSON.parse(sessionStorage.getItem('likedRecipes') || '[]');

function toggleHeart(btn) {
    var id = btn.getAttribute('data-id') || 'modal';
    if (btn.classList.contains('liked')) {
        btn.classList.remove('liked');
        likedRecipes = likedRecipes.filter(function(r) { return r !== id; });
    } else {
        btn.classList.add('liked');
        if (likedRecipes.indexOf(id) === -1) likedRecipes.push(id);
    }
    sessionStorage.setItem('likedRecipes', JSON.stringify(likedRecipes));
}

function applyLikedHearts() {
    document.querySelectorAll('.card-icon-heart').forEach(function(btn) {
        if (likedRecipes.indexOf(btn.getAttribute('data-id')) !== -1) btn.classList.add('liked');
    });
}

document.addEventListener('DOMContentLoaded', function() {
    renderAuthUI();
    applyLikedHearts();
    var fy = document.getElementById('footerYear');
    if (fy) fy.textContent = new Date().getFullYear();
});

/* ===== CLICKABLE STAR FILTER ===== */
function setStarFilter(starNum, containerId) {
    var container = document.getElementById(containerId || 'sidebarStars');
    if (!container) return;
    container.querySelectorAll('.star-btn').forEach(function(btn) {
        var val = parseInt(btn.getAttribute('data-star'));
        btn.classList.toggle('filled', val <= starNum);
    });
}

/* ===== CAROUSEL ===== */
var carouselIndex = 0;

function carouselNext() {
    var track = document.getElementById('carouselTrack');
    if (!track) return;
    var cards = track.querySelectorAll('.recipe-card');
    var visible = window.innerWidth <= 900 ? 2 : 4;
    carouselIndex = Math.min(carouselIndex + 1, Math.max(0, cards.length - visible));
    updateCarousel();
}

function carouselPrev() {
    carouselIndex = Math.max(carouselIndex - 1, 0);
    updateCarousel();
}

function updateCarousel() {
    var track = document.getElementById('carouselTrack');
    if (!track) return;
    var cards = track.querySelectorAll('.recipe-card');
    if (!cards.length) return;
    track.style.transform = 'translateX(-' + (carouselIndex * (cards[0].offsetWidth + 15)) + 'px)';
}

/* ===== RECIPE MODAL ===== */
function openRecipeModal(id) {
    var m = document.getElementById('recipeModal');
    if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function closeRecipeModal() {
    var m = document.getElementById('recipeModal');
    if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}

function selectVersion(v) {
    var btn = document.querySelector('.version-btn');
    if (btn) btn.textContent = v + ' \u25BE';
    toggleDropdown('versionDropdown');
}

/* ===== COMMENT BUBBLES ===== */
function toggleBubblePopup(bubbleBtn) {
    document.querySelectorAll('.bubble-popup').forEach(function(el) { el.remove(); });
    var popup = document.createElement('div');
    popup.className = 'bubble-popup open';
    popup.innerHTML = '<textarea placeholder="Add a comment..."></textarea><button onclick="submitBubbleComment(this)">Post</button>';
    bubbleBtn.style.position = 'relative';
    bubbleBtn.appendChild(popup);
    popup.querySelector('textarea').focus();
    event.stopPropagation();
}

function submitBubbleComment(btn) {
    var popup = btn.closest('.bubble-popup');
    var text = popup.querySelector('textarea').value.trim();
    if (text) alert('Comment posted: ' + text);
    popup.remove();
}

/* ===== PROFILE TABS ===== */
function switchProfileTab(tab, link) {
    document.querySelectorAll('.profile-tabs a').forEach(function(a) { a.classList.remove('active'); });
    link.classList.add('active');
}

/* ===== MESSAGES ===== */
function selectConversation(preview) {
    document.querySelectorAll('.message-preview').forEach(function(el) { el.classList.remove('active'); });
    preview.classList.add('active');
}

/* ===== ACCOUNT TAB HIGHLIGHT (replaces PHP $activeTab) ===== */
function applyAccountActiveTab() {
    var links = document.querySelectorAll('.account-sidebar a[data-tab]');
    if (!links.length) return;
    var tab = getQueryParam('tab') || 'profile';
    links.forEach(function(a) {
        a.classList.toggle('active', a.getAttribute('data-tab') === tab);
    });
}

/* ===== SEARCH RESULTS HEADING (replaces PHP $q echo) ===== */
function applySearchHeading() {
    var info = document.querySelector('.search-results-info');
    if (!info) return;
    var q = getQueryParam('q') || 'Meatloaf';
    info.textContent = q + ' > Finalized > 4+ Stars';
}
