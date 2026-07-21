document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.nav-tab');
  const contents = document.querySelectorAll('.tab-content');
  const scrollBody = document.querySelector('.scroll-body');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target');

      // Toggle tab active state
      tabs.forEach(t => t.classList.toggle('active', t === tab));

      // Toggle content section active state
      contents.forEach(c => c.classList.toggle('active', c.id === target));

      // Reset scroll position on tab switch
      scrollBody.scrollTop = 0;
    });
  });
});