// Utilities
    const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

    // Mobile Nav Toggle
    const menuBtn = document.getElementById('menuBtn');
    const mobile = document.getElementById('mobileMenu');
    menuBtn.addEventListener('click', () => {
      const open = mobile.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('#mobileMenu a').forEach(a=>a.addEventListener('click',()=>{
      mobile.classList.remove('open');
      menuBtn.setAttribute('aria-expanded','false');
    }));

    // Smooth scroll for in‑page anchors
    $$('.nav a, #mobileMenu a, .cta a').forEach(link => {
      link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if(href && href.startsWith('#')){
          e.preventDefault();
          document.querySelector(href)?.scrollIntoView({behavior:'smooth'});
        }
      })
    });

    // Reveal on scroll
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      })
    }, {threshold:.1});
    $$('.reveal').forEach(el=>io.observe(el));

    // Portfolio filter
    const grid = document.getElementById('portfolioGrid');
    const filterBtns = $$('.filters button');
    filterBtns.forEach(btn=>btn.addEventListener('click',()=>{
      filterBtns.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      $$('.work', grid).forEach(item=>{
        const show = f==='all' || item.dataset.cat===f;
        item.style.display = show ? 'block' : 'none';
      });
    }));

    // KPI count‑up when visible
    const counters = $$('[data-count]');
    const io2 = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          const el = e.target; const target = +el.dataset.count;
          let start = 0; const step = Math.max(1, Math.round(target/100));
          const tick = () => {
            start += step;
            if(start >= target){ el.textContent = target.toString(); }
            else { el.textContent = start.toString(); requestAnimationFrame(tick); }
          };
          requestAnimationFrame(tick);
          io2.unobserve(el);
        }
      })
    }, {threshold:.8});
    counters.forEach(c=>io2.observe(c));

    // Testimonials simple rotator
    const slides = $$('.slide');
    let i = 0; setInterval(()=>{
      slides[i].classList.remove('active');
      i = (i+1) % slides.length;
      slides[i].classList.add('active');
    }, 5000);

    // Contact form validation (front‑end demo)
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if(!data.name || !data.email || !data.message){
        status.textContent = 'Please complete all fields.';
        status.style.color = 'var(--danger)';
        return;
      }
      const ok = /.+@.+\..+/.test(data.email);
      if(!ok){
        status.textContent = 'Enter a valid email address.';
        status.style.color = 'var(--danger)';
        return;
      }
      status.textContent = 'Thanks! Your message has been queued.';
      status.style.color = 'var(--brand-2)';
      form.reset();
    });

    // Footer year & back‑to‑top
    document.getElementById('year').textContent = new Date().getFullYear();
    const back = document.getElementById('backToTop');
    window.addEventListener('scroll',()=>{
      back.style.display = window.scrollY>600 ? 'block' : 'none';
    });
    back.addEventListener('click',()=> window.scrollTo({top:0,behavior:'smooth'}));