const chart = document.querySelector('.chart');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    chart.classList.add('chart-visible');
    observer.disconnect();
  }, { threshold: 0.3 });

  observer.observe(chart);
}
