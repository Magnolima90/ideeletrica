// ===== Configuração única do cliente (trocar aqui se mudar) =====
const WHATSAPP = "5585992002980"; // IDE'ELETRICA — confirmado
const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll("[data-wa]").forEach(a => a.href = wa(a.dataset.wa));

// Menu mobile
const burger = document.getElementById("burger"), menu = document.getElementById("menu");
if (burger && menu) {
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.textContent = open ? "✕" : "☰";
  });
  const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.textContent = "☰"; };
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { closeMenu(); burger.focus(); } });
}

// Reveal on scroll (uma vez, em cascata leve entre irmãos)
document.querySelectorAll(".reveal").forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
  el.style.setProperty("--d", Math.min(sibs.indexOf(el), 5) * 0.09 + "s");
});
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Portfólio: filtros + lightbox
const filterBtns = document.querySelectorAll(".filters button");
const projItems = document.querySelectorAll(".gal figure[data-cat]");
// Oculta filtros sem nenhum item na categoria
filterBtns.forEach(btn => {
  const f = btn.dataset.filter;
  if (f !== "todos" && ![...projItems].some(fig => fig.dataset.cat.split(" ").includes(f))) btn.hidden = true;
});
let projFilter = "todos", projExpanded = false;
const moreBtn = document.getElementById("moreProj");
const applyProj = () => {
  let shown = 0;
  projItems.forEach(fig => {
    const match = projFilter === "todos" || fig.dataset.cat.split(" ").includes(projFilter);
    fig.classList.toggle("hide", !match);
    const overLimit = match && projFilter === "todos" && !projExpanded && shown >= 6;
    fig.classList.toggle("more-hide", overLimit);
    if (match) shown++;
  });
  if (moreBtn) moreBtn.hidden = !(projFilter === "todos" && !projExpanded && shown > 6);
};
filterBtns.forEach(btn => btn.addEventListener("click", () => {
  filterBtns.forEach(b => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
  projFilter = btn.dataset.filter;
  applyProj();
}));
if (moreBtn) moreBtn.addEventListener("click", () => { projExpanded = true; applyProj(); });
applyProj();
const lb = document.getElementById("lightbox");
if (lb) {
  const lbImg = lb.querySelector("img"), lbTitle = lb.querySelector("h3"),
        lbDesc = lb.querySelector("p"), lbCta = lb.querySelector(".btn");
  projItems.forEach(fig => fig.addEventListener("click", e => {
    if (e.target.closest("a")) return;
    const img = fig.querySelector("img");
    lbImg.src = img.src; lbImg.alt = img.alt;
    lbTitle.textContent = fig.dataset.title;
    lbDesc.textContent = fig.dataset.desc;
    lbCta.href = wa(`Olá! Vim pelo site da IDE'ELETRICA e quero um orçamento de um serviço semelhante a: ${fig.dataset.title}.`);
    lb.showModal();
  }));
  lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
}

// Formulário simples → WhatsApp (sem backend; nada é guardado no site)
const form = document.getElementById("orcForm");
if (form) {
  const digits = v => v.replace(/\D/g, "");
  const waInput = form.elements.whatsapp;
  waInput.addEventListener("input", () => {
    let d = digits(waInput.value).slice(0, 11);
    if (d.length > 6) d = `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
    else if (d.length > 2) d = `(${d.slice(0,2)}) ${d.slice(2)}`;
    else if (d.length > 0) d = `(${d}`;
    waInput.value = d;
  });
  const rules = [
    ["nome", v => v.trim().split(/\s+/).length >= 2, "Informe seu nome completo."],
    ["whatsapp", v => digits(v).length >= 10, "Informe um WhatsApp válido com DDD."],
    ["bairro", v => v.trim().length >= 2, "Informe o bairro do serviço."],
    ["servico", v => !!v, "Selecione o serviço desejado."],
  ];
  const setErr = (id, msg) => {
    const el = form.elements[id], err = document.getElementById("err-" + id);
    if (err) { err.textContent = msg || ""; err.hidden = !msg; }
    if (el) el.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };
  rules.forEach(([id, ok, msg]) => {
    const el = form.elements[id];
    if (el) el.addEventListener("input", () => setErr(id, ok(el.value) ? "" : msg));
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const box = document.getElementById("formError"), okBox = document.getElementById("formSuccess");
    box.hidden = true; okBox.hidden = true;
    let firstBad = null;
    rules.forEach(([id, ok, msg]) => {
      const el = form.elements[id];
      if (!setErr(id, ok(el.value) ? "" : msg) && !firstBad) firstBad = el;
    });
    if (firstBad) {
      box.textContent = "Confira os campos destacados e tente novamente.";
      box.hidden = false; firstBad.focus(); return;
    }
    const v = id => form.elements[id].value.trim();
    const urgencia = form.querySelector("input[name=urgencia]:checked").value;
    const msg = `Olá! Sou ${v("nome")} e vim pelo site da IDE'ELETRICA.\n\n` +
      `*Serviço desejado:* ${v("servico")}\n` +
      `*Bairro:* ${v("bairro")} (Fortaleza-CE)\n` +
      `*Meu WhatsApp:* ${v("whatsapp")}` +
      (urgencia === "Urgente" ? `\n*Urgência:* Urgente` : "") +
      (v("desc") ? `\n*Descrição:* ${v("desc")}` : "") +
      `\n\nPode me passar um orçamento? Posso anexar fotos do local nesta conversa.`;
    okBox.textContent = "Tudo certo! Abrindo o WhatsApp da IDE'ELETRICA com sua solicitação pronta — você poderá anexar fotos na conversa.";
    okBox.hidden = false;
    const btn = form.querySelector(".btn-send"), label = btn && btn.querySelector(".send-label");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Abre a aba já no clique (evita bloqueio de pop-up) e direciona após o loader breve
    const win = window.open("", "_blank");
    if (btn && !reduce) {
      btn.classList.add("sending"); btn.disabled = true;
      if (label) label.textContent = "Abrindo o WhatsApp";
    }
    setTimeout(() => {
      if (win) { win.opener = null; win.location.href = wa(msg); }
      else window.open(wa(msg), "_blank", "noopener");
      if (btn) setTimeout(() => {
        btn.classList.remove("sending"); btn.disabled = false;
        if (label) label.textContent = "Solicitar meu orçamento";
      }, 900);
    }, reduce ? 0 : 650);
  });
}

// Compartilhar o site (Web Share API; sem suporte, copia o link)
document.querySelectorAll("[data-share]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const label = btn.querySelector(".share-label");
    const data = {
      title: "IDE'ELETRICA — Instalações elétricas em Fortaleza-CE",
      text: "Instalações elétricas, automação, câmeras e interfones em Fortaleza-CE. Peça orçamento pelo WhatsApp:",
      url: "https://ideeletrica.pages.dev/"
    };
    const feedback = txt => {
      if (!label) return;
      const original = label.textContent;
      label.textContent = txt;
      setTimeout(() => { label.textContent = original; }, 2400);
    };
    if (navigator.share) {
      try { await navigator.share(data); } catch (e) { /* usuário cancelou */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(data.url);
      feedback("Link copiado!");
    } catch (e) {
      feedback(data.url);
    }
  });
});

const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();

// Tilt 3D leve nos cards de serviço (só desktop com mouse; desligado no mobile e em reduced-motion)
(() => {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 861px)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!fine.matches || reduce.matches) return;
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.classList.add("tilting");
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("tilting");
      card.style.transform = "";
    });
  });
})();

// Botão voltar ao topo (discreto; aparece após rolar)
(() => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "to-top";
  btn.setAttribute("aria-label", "Voltar ao topo da página");
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(btn);
  const toggle = () => btn.classList.toggle("show", window.scrollY > 600);
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
  btn.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
})();
