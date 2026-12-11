(function () {
  // revelar ao rolar
  var els = document.querySelectorAll(".revela");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("vis");
            io.unobserve(e.target);
            if (e.target.classList.contains("num")) contar(e.target.querySelector("b"));
          }
        });
      },
      { threshold: 0.15 },
    );
    els.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    els.forEach(function (el) {
      el.classList.add("vis");
    });
  }

  // contador
  function contar(b) {
    var alvo = +b.dataset.n,
      t0 = null;
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1);
      b.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(passo);
      else if (alvo >= 1000) b.textContent = alvo.toLocaleString("pt-BR") + "+";
    }
    requestAnimationFrame(passo);
  }

  // filtros
  var bts = document.querySelectorAll(".filtros button"),
    cards = document.querySelectorAll(".card");
  bts.forEach(function (b) {
    b.addEventListener("click", function () {
      bts.forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      cards.forEach(function (c) {
        var ok = b.dataset.f === "todos" || c.dataset.c === b.dataset.f;
        c.classList.toggle("oculto", !ok);
        if (ok) {
          c.classList.add("vis");
        }
      });
    });
  });

  // sacola
  var q = 0,
    t = 0,
    sac = document.getElementById("sacola");
  document.querySelectorAll(".add").forEach(function (a) {
    a.addEventListener("click", function () {
      q++;
      t += +a.dataset.p;
      document.getElementById("qtd").textContent = q;
      document.getElementById("tot").textContent = t;
      sac.classList.add("on");
      sac.classList.remove("bate");
      void sac.offsetWidth;
      sac.classList.add("bate");
    });
  });

  // inclinação 3D nos cards
  if (
    matchMedia("(hover:hover)").matches &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches
  ) {
    cards.forEach(function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transition = "box-shadow .25s";
        c.style.transform =
          "perspective(700px) rotateY(" +
          x * 10 +
          "deg) rotateX(" +
          -y * 10 +
          "deg) translateY(-4px)";
      });
      c.addEventListener("mouseleave", function () {
        c.style.transition = "transform .4s, box-shadow .25s";
        c.style.transform = "";
      });
    });
  }
})();
