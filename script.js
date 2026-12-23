const m = document.querySelector('.menu'),
  vt = document.getElementById('view-top'),
  vf = document.getElementById('view-flow'),
  vc = document.getElementById('view-consult'),
  C = 'ご相談フォーム｜WEB × PT';
const T = 'WEB × PT｜理学療法士のホームページ・LP制作',
  F = 'ご相談から公開までの流れ｜WEB × PT';
m.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  m.open = false
}));
addEventListener('keydown', e => {
  if (e.key === 'Escape') m.open = false
});
const MAIL = 'anxinanob@gmail.com',
  LINE = 'https://lin.ee/ZBmenmK';
const cf = document.getElementById('cf'),
  sb = document.getElementById('send'),
  st = document.getElementById('st'),
  nm = document.getElementById('f-name');

function upd() {
  sb.textContent = cf.via.value === 'line' ? 'LINEで相談する' : 'メールを作成する';
  st.textContent = ''
}
cf.addEventListener('change', upd);
upd();
cf.addEventListener('submit', async e => {
  e.preventDefault();
  if (!nm.value.trim()) {
    st.textContent = 'お名前を入力してください。';
    nm.focus();
    return
  }
  const f = new FormData(cf),
    t = ['お名前：' + f.get('yourname'), '施設名・屋号：' + (f.get('org') || '未記入'), 'ご相談の内容：' + f.get('kind'), '業種・分野：' + (f.get('field') || '未記入'), '', 'お困りごと・ご要望：', f.get('msg') || '未記入'].join('\n');
  if (cf.via.value === 'mail') {
    location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('ホームページ制作のご相談') + '&body=' + encodeURIComponent(t);
    st.textContent = 'メールアプリが開かない場合は、' + MAIL + ' 宛てにお送りください。'
  } else {
    let ok = false;
    try {
      await navigator.clipboard.writeText(t);
      ok = true
    } catch (_) {}
    window.open(LINE, '_blank', 'noopener');
    st.textContent = ok ? '入力内容をコピーしました。LINEのトーク画面に貼り付けて送信してください。' : 'LINEを開きました。ご相談の内容を、トーク画面に入力してください。'
  }
});

function route() {
  const h = location.hash.slice(1),
    f = h === 'flow',
    c = h === 'consult';
  vt.hidden = f || c;
  vf.hidden = !f;
  vc.hidden = !c;
  document.title = f ? F : c ? C : T;
  m.open = false;
  if (f || c || !h) {
    scrollTo(0, 0)
  } else {
    const el = document.getElementById(h);
    if (el) el.scrollIntoView()
  }
}
addEventListener('hashchange', route);
route();

const fadeTargets = document.querySelectorAll('#service, #works, #about, #news, #contact');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        obs.unobserve(en.target);   // 一度表示したら、監視をやめる
      }
    });
  }, {
    threshold: 0,
    rootMargin: '0px 0px -12% 0px'  // 画面の下から12%入ったら表示する
  });

  fadeTargets.forEach(el => {
    el.classList.add('fade');       // JSが動くときだけ、最初に隠す
    io.observe(el);
  });
}