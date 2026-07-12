/**
 * App boot — Step 1: reduced-motion gate stub only.
 * Motion modules load in Steps 6–7.
 */
function applyMotionPreference() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.toggle('motion-reduce', reduce);
  document.documentElement.classList.toggle('motion-ok', !reduce);
}

applyMotionPreference();

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
motionQuery.addEventListener('change', applyMotionPreference);
