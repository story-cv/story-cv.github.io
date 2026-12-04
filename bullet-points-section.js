(function () {
  var section = document.querySelector('.scv-drafts');
  if (!section) return;

  function playOnce() {
    section.classList.add('is-playing');
  }

  if (typeof window.IntersectionObserver !== 'function') {
    playOnce();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
        playOnce();
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  observer.observe(section);
})();
