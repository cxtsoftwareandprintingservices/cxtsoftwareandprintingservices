 const counters = document.querySelectorAll('.number');
const section = document.getElementById('aboutContent');
let started = false;

 function countUp() {
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const speed = 200; // smaller = faster
        const updateCount = () => {
          const current = +counter.innerText;
          const increment = target / speed;
          if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(updateCount, 20);
          } else {
            counter.innerText = target;
          }
        };
        updateCount();
      });
    }

    window.addEventListener('scroll', () => {
      const sectionTop = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (sectionTop < windowHeight && !started) {
        started = true;
        countUp();
      }
    });