{
  // ▼ 계정 목록: 여기만 고치면 버튼이 바뀝니다
  //   셋째 칸(선택): nb = 네이버 블로그, yt = 유튜브, tt = 틱톡 → [채널 이름, 'https://주소']
  //   주소가 있는 아이콘만 보이고, 순서는 항상 인스타그램 - 네이버 블로그 - 유튜브 - 틱톡이에요.
  const ACCOUNTS = [
    ['amy_park1107','Amy'],
    ['bounce_insta','위스키 | 와인 | 맛집'],
    ['ajhn__','ajh'],
    ['jaein_daily','박재인'],
    ['raccoonkun','맥주 전통주 전문가 | 맥덕라쿤군', {yt: ['맥덕라쿤군', 'https://youtube.com/@beergeekraccoonkun'], tt: ['맥덕라쿤군', 'https://www.tiktok.com/@raccoonkun3']}],
    ['lulie___','루루랜드 | 한서경', {nb: ['인생은 루루처럼', 'https://m.blog.naver.com/lulmom']}],
    ['jo__n_eat','조앤 Joanne | Wine · Dining · Lifestyle', {nb: ['죠앤잇의 맛있는 공간', 'https://m.blog.naver.com/daily_joanne']}],
    ['sool_ottaku','방구석술쟁이', {nb: ['방구석 술쟁이의 하루 한 잔', 'https://m.blog.naver.com/sool_ottaku']}],
    ['jun.barlogue','주정붕이'],
    ['mayeosa.choice','마여사.마언니', {nb: ['마여사의 달달한 인생', 'https://m.blog.naver.com/ccomaloveij'], yt: ['마여사 라이프', 'https://youtube.com/@mayeosa_life'], tt: ['마여사', 'https://www.tiktok.com/@mayeosa.1pick']}],
  ];
  // ▲
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ig = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none"/></svg>';
  const chIcon = {
    yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M8.6 6.2v11.6l9.6-5.8z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(-.5 .4)"><path fill="#25F4EE" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></g><g transform="translate(.5 -.4)"><path fill="#FE2C55" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></g><path fill="#fff" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    nb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M6.5 5.5h3.6l3.9 6v-6h3.5v13h-3.6l-3.9-6v6H6.5z"/></svg>',
  };
  const LABEL = {yt: '유튜브', tt: '틱톡', nb: '네이버 블로그'};
  const isUrl = u => /^https:\/\/[^\s"'<>]+$/.test(u || '');
  document.getElementById('links').innerHTML = ACCOUNTS.map(([id, name, ch = {}]) => {
    const igUrl = `https://www.instagram.com/${encodeURIComponent(id)}/`;
    const extra = ['nb', 'yt', 'tt'].map(k => {
      const [title, url] = Array.isArray(ch[k]) ? ch[k] : ['', ch[k]];
      if (!isUrl(url)) return '';
      const label = `${title || name} ${LABEL[k]}`;
      return `<a class="s ${k}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(label)}" title="${esc(label)}">${chIcon[k]}</a>`;
    }).join('');
    return `<li><a class="s ig" href="${igUrl}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">${ig}</a>${extra}<a class="txt" href="${igUrl}" target="_blank" rel="noopener noreferrer"><span class="name">${esc(name)}</span><span class="id">@${esc(id)}</span></a></li>`;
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
