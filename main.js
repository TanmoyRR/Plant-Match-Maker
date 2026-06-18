var filterBtns = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.products_grid .card');

var urlParams = new URLSearchParams(window.location.search);
var activeMatcher = urlParams.get('matcher');

if (activeMatcher && cards.length > 0) {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    cards.forEach(function (card) {
        var cats = card.getAttribute('data-category') || '';
        card.style.display = cats.includes(activeMatcher) ? 'flex' : 'none';
    });
}

if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            activeMatcher = null;
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');

            var filter = this.getAttribute('data-filter');

            cards.forEach(function (card) {
                if (filter === 'all') {
                    card.style.display = 'flex';
                } else {
                    var cats = card.getAttribute('data-category') || '';
                    card.style.display = cats.includes(filter) ? 'flex' : 'none';
                }
            });
        });
    });
}

var contactForm = document.getElementById('contactForm');
var formSuccess = document.getElementById('formSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = document.getElementById('name').value.trim();
        var email = document.getElementById('email').value.trim();
        var message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert('Please fill in all required fields.');
            return;
        }

        contactForm.style.display = 'none';
        if (formSuccess) {
            formSuccess.style.display = 'block';
        }
    });
}

var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .matcher_card, .team_card, .value_card, .gallery-item').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});