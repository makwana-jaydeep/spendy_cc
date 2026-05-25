// main.js — students will add JavaScript here as features are built

(function () {
    var trigger = document.getElementById('see-how-btn');
    var modal = document.getElementById('video-modal');
    if (!trigger || !modal) return;

    var player = document.getElementById('how-it-works-video');
    var closeEls = modal.querySelectorAll('[data-video-close]');
    var videoSrc = player ? player.getAttribute('data-video-src') : '';

    function openModal() {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        if (player && videoSrc) player.setAttribute('src', videoSrc);
    }

    function closeModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (player) player.setAttribute('src', '');
    }

    trigger.addEventListener('click', openModal);

    for (var i = 0; i < closeEls.length; i++) {
        closeEls[i].addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
})();
