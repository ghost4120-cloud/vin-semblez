{
  // ▼ 계정 목록: 여기만 고치면 버튼이 바뀝니다
  const ACCOUNTS = [
    ['amy_park1107','Amy'],
    ['bounce_insta','위스키 | 와인 | 맛집'],
    ['ajhn__','ajh'],
    ['jaein_daily','박재인'],
    ['raccoonkun','맥주 전통주 전문가 | 맥덕라쿤군'],
    ['lulie___','루루랜드 | 한서경'],
    ['jo__n_eat','조앤 Joanne | Wine · Dining · Lifestyle'],
    ['sool_ottaku','방구석술쟁이'],
    ['jun.barlogue','주정붕이'],
    ['mayeosa.choice','마여사.마언니'],
  ];
  // ▲
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ig = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none"/></svg>';
  const arrow = '<svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  document.getElementById('links').innerHTML = ACCOUNTS.map(([id, name]) => {
    return `<li><a href="https://www.instagram.com/${encodeURIComponent(id)}/" target="_blank" rel="noopener noreferrer"><span class="ini" aria-hidden="true">${ig}</span><span class="txt"><span class="name">${esc(name)}</span><span class="id">@${esc(id)}</span></span>${arrow}</a></li>`;
  }).join('');
  const sl = document.getElementById('slides'), dots = document.getElementById('dots');
  const pics = [...sl.querySelectorAll('img')];
  dots.innerHTML = pics.map((_, i) => `<button type="button" aria-label="${i+1}번째 사진"></button>`).join('');
  const btns = [...dots.children];
  let cur = 0;
  const mark = () => btns.forEach((b, i) => b.setAttribute('aria-current', i === cur));
  const go = i => { cur = (i + pics.length) % pics.length; sl.scrollTo({left: cur * sl.clientWidth, behavior: reduce ? 'auto' : 'smooth'}); mark(); };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  btns.forEach((b, i) => b.addEventListener('click', () => { go(i); restart(); }));
  sl.addEventListener('scroll', () => { const i = Math.round(sl.scrollLeft / sl.clientWidth); if (i !== cur) { cur = i; mark(); } }, {passive: true});
  sl.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { go(cur + 1); restart(); } if (e.key === 'ArrowLeft') { go(cur - 1); restart(); } });
  let timer;
  const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(cur + 1), 4500); };
  sl.addEventListener('pointerdown', restart);
  mark(); restart();
}
