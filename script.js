
  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;

      // close others
      document.querySelectorAll('.accordion-item')
        .forEach(i => i.classList.remove('active'));

      // toggle current
      item.classList.toggle('active');
    });
  });

