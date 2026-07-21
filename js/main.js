// 4MA Construction — instant estimator + scroll reveals

(function () {
  var state = { type: 'new_home', sqft: 2500, finish: 'standard' };

  var BASE = { new_home: 150, remodel: 95, addition: 135, commercial: 120 };
  var MULT = { standard: 1, premium: 1.4, luxury: 1.9 };

  function money(n) {
    return '$' + (Math.round(n / 1000) * 1000).toLocaleString('en-US');
  }

  function render() {
    var per = (BASE[state.type] || 150) * (MULT[state.finish] || 1);
    var sq = Math.max(200, Number(state.sqft) || 0);
    document.getElementById('est-sqft-label').textContent =
      Number(state.sqft).toLocaleString('en-US') + ' sq ft';
    document.getElementById('est-range').textContent =
      money(per * sq * 0.9) + ' – ' + money(per * sq * 1.18);
  }

  document.getElementById('est-type').addEventListener('change', function (e) {
    state.type = e.target.value;
    render();
  });
  document.getElementById('est-sqft').addEventListener('input', function (e) {
    state.sqft = e.target.value;
    render();
  });
  document.querySelectorAll('.fin-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.finish = btn.dataset.finish;
      document.querySelectorAll('.fin-btn').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      render();
    });
  });
  render();

  // Contact form (no backend yet)
  var form = document.querySelector('.contact-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button');
    btn.textContent = 'Thanks — we’ll reply within one business day';
    btn.disabled = true;
  });

  // Scroll reveals
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
