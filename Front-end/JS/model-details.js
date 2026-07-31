document.addEventListener('DOMContentLoaded', function () {
  // ─── Gallery: thumbnails + prev/next arrows on the main image ────────────
  var mainImg   = document.getElementById('mdGalleryMain');
  var thumbs    = Array.from(document.querySelectorAll('.model-gallery-thumb'));
  var prevBtn   = document.getElementById('mdGalleryPrev');
  var nextBtn   = document.getElementById('mdGalleryNext');
  var currentIndex = 0;

  // Collect all image srcs once for use in both gallery and lightbox
  var gallerySrcs = thumbs.length
    ? thumbs.map(function (t) { return t.dataset.src; })
    : (mainImg ? [mainImg.src] : []);

  function showIndex(index) {
    if (!mainImg) return;
    currentIndex = ((index % Math.max(gallerySrcs.length, 1)) + Math.max(gallerySrcs.length, 1)) % Math.max(gallerySrcs.length, 1);
    mainImg.src = gallerySrcs[currentIndex];
    thumbs.forEach(function (t) { t.classList.remove('is-active'); });
    if (thumbs[currentIndex]) thumbs[currentIndex].classList.add('is-active');
  }

  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener('click', function () { showIndex(i); });
  });

  if (prevBtn) prevBtn.addEventListener('click', function () { showIndex(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { showIndex(currentIndex + 1); });

  // ─── Thumbnail strip scroll arrows ────────────────────────────────────────
  var thumbsStrip  = document.getElementById('mdThumbsStrip');
  var thumbPrevBtn = document.getElementById('mdThumbPrev');
  var thumbNextBtn = document.getElementById('mdThumbNext');
  var THUMB_SCROLL = 140; // px per click (~2 thumbs)

  function updateThumbArrows() {
    if (!thumbsStrip || !thumbPrevBtn || !thumbNextBtn) return;
    var atStart = thumbsStrip.scrollLeft <= 2;
    var atEnd   = thumbsStrip.scrollLeft + thumbsStrip.clientWidth >= thumbsStrip.scrollWidth - 2;
    thumbPrevBtn.disabled = atStart;
    thumbNextBtn.disabled = atEnd;
    // hide arrows entirely when strip fits without scrolling
    var needsScroll = thumbsStrip.scrollWidth > thumbsStrip.clientWidth + 4;
    thumbPrevBtn.style.display = needsScroll ? '' : 'none';
    thumbNextBtn.style.display = needsScroll ? '' : 'none';
  }

  if (thumbPrevBtn) {
    thumbPrevBtn.addEventListener('click', function () {
      if (thumbsStrip) thumbsStrip.scrollLeft -= THUMB_SCROLL;
    });
  }
  if (thumbNextBtn) {
    thumbNextBtn.addEventListener('click', function () {
      if (thumbsStrip) thumbsStrip.scrollLeft += THUMB_SCROLL;
    });
  }
  if (thumbsStrip) {
    thumbsStrip.addEventListener('scroll', updateThumbArrows);
  }
  updateThumbArrows();

  // ─── Lightbox ─────────────────────────────────────────────────────────────
  var lightbox   = document.getElementById('mdLightbox');
  var lbImg      = document.getElementById('mdLbImg');
  var lbClose    = document.getElementById('mdLbClose');
  var lbPrev     = document.getElementById('mdLbPrev');
  var lbNext     = document.getElementById('mdLbNext');
  var lbBody     = document.getElementById('mdLbBody');
  var lbThumbs   = Array.from(document.querySelectorAll('.md-lb-thumb'));

  function lbShowIndex(index) {
    if (!lbImg || !gallerySrcs.length) return;
    currentIndex = ((index % gallerySrcs.length) + gallerySrcs.length) % gallerySrcs.length;
    lbImg.src = gallerySrcs[currentIndex];
    lbThumbs.forEach(function (t) { t.classList.remove('is-active'); });
    if (lbThumbs[currentIndex]) {
      lbThumbs[currentIndex].classList.add('is-active');
      lbThumbs[currentIndex].scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    // keep main gallery in sync
    mainImg.src = gallerySrcs[currentIndex];
    thumbs.forEach(function (t) { t.classList.remove('is-active'); });
    if (thumbs[currentIndex]) thumbs[currentIndex].classList.add('is-active');
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbShowIndex(index);
    lbClose && lbClose.focus();
    // hide arrows when only one image
    if (gallerySrcs.length <= 1) {
      if (lbPrev) lbPrev.hidden = true;
      if (lbNext) lbNext.hidden = true;
    }
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  // Open when clicking the main gallery image
  if (mainImg) {
    mainImg.addEventListener('click', function () {
      openLightbox(currentIndex);
    });
  }

  // Lightbox controls
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev)  lbPrev.addEventListener('click',  function () { lbShowIndex(currentIndex - 1); });
  if (lbNext)  lbNext.addEventListener('click',  function () { lbShowIndex(currentIndex + 1); });

  // Click backdrop (outside the image body) to close
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (lbBody && !lbBody.contains(e.target) && e.target !== lbClose && e.target !== lbPrev && e.target !== lbNext) {
        closeLightbox();
      }
    });
  }

  // Lightbox thumbnails
  lbThumbs.forEach(function (thumb, i) {
    thumb.addEventListener('click', function () { lbShowIndex(i); });
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   lbShowIndex(currentIndex - 1);
    if (e.key === 'ArrowRight')  lbShowIndex(currentIndex + 1);
  });

  // ─── Tabs: Description / Technical Specifications / Downloads / Reviews ──
  var tabButtons = document.querySelectorAll('.model-tab-btn');
  var tabPanels  = document.querySelectorAll('.model-tab-panel');

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.dataset.tab;
      tabButtons.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      tabPanels.forEach(function (panel) {
        panel.classList.toggle('is-active', panel.dataset.panel === target);
      });
    });
  });
});
