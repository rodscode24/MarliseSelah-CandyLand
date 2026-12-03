const galleryCards = document.querySelectorAll('#gallery .memory');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const mobileGallery = matchMedia('(max-width: 650px)');

const revealed = new WeakSet();
const cardEntrances = new Set();
const galleryObserver = new IntersectionObserver(entries => {
  if (!mobileGallery.matches || motionPreference.matches) return;
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const card = entry.target;
    galleryObserver.unobserve(card);
    revealed.add(card);
    const columnDelay = Array.prototype.indexOf.call(galleryCards, card) % 2 * 75;
    const animation = card.animate(
      [{ scale: '0.72', opacity: 0.55 }, { scale: '1', opacity: 1 }],
      { duration: 480, delay: columnDelay, easing: 'cubic-bezier(.2,.75,.3,1)', fill: 'backwards' }
    );
    cardEntrances.add(animation);
    animation.onfinish = () => cardEntrances.delete(animation);
  }
}, { threshold: 0.12 });

function updateGallery() {
  galleryObserver.disconnect();
  for (const animation of cardEntrances) animation.cancel();
  cardEntrances.clear();
  if (!mobileGallery.matches || motionPreference.matches) return;
  for (const card of galleryCards) {
    if (!revealed.has(card)) galleryObserver.observe(card);
  }
}

if (!motionPreference.matches) {
  const invitation = document.querySelector('.hero .intro > div:first-child');
  const entrance = invitation.animate(
    [{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }],
    { duration: 480, easing: 'ease-out' }
  );
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) entrance.cancel();
  });
}

motionPreference.addEventListener('change', updateGallery);
mobileGallery.addEventListener('change', updateGallery);
updateGallery();
