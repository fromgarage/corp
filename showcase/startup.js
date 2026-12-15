const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const parallaxElements = document.querySelectorAll('.rellax');
let rellax = null;

if (!prefersReducedMotion && window.Rellax && parallaxElements.length) {
  rellax = new window.Rellax('.rellax', {
    center: false,
    vertical: true,
    horizontal: false,
    breakpoints: [576, 768, 1201],
  });
  document.documentElement.dataset.rellaxReady = 'true';
} else {
  document.documentElement.dataset.rellaxReady = prefersReducedMotion ? 'reduced' : 'fallback';
}

function setupDemo() {
  const get = selector => document.querySelector(selector);
  const list = get('.pf-accounts');
  const select = get('.pf-toolbar select');
  const details = get('.pf-details');
  const action = get('.pf-approve');
  const map = get('.pf-map');
  const nodes = [...map.querySelectorAll('.pf-task')];
  const paths = [...map.querySelectorAll('path')];
  const jobs = [
    { name: '北野製作所', id: 'FG-024', plan: 'Scale', amount: '¥1,200,000', legal: true, finance: false },
    { name: 'ミナト商事', id: 'FG-025', plan: 'Team', amount: '¥480,000', legal: false, finance: false },
    { name: '東雲デザイン', id: 'FG-023', plan: 'Team', amount: '¥480,000', legal: true, finance: true },
  ];
  const initial = jobs.map(job => ({ ...job }));
  const complete = job => job.legal && job.finance;
  const stages = job => [true, job.legal, job.finance, complete(job) ? true : null];
  const nextReview = job => !job.legal ? 'legal' : !job.finance ? 'finance' : 'target';
  let index = 0;
  let review = nextReview(jobs[index]);

  const rows = jobs.map((job, i) => {
    select.add(new Option(job.id + '　' + job.name, i));
    const row = document.createElement('button');
    row.type = 'button';
    row.innerHTML = `<span><b>${job.name}</b><small>${job.id}</small></span><i></i><i></i><i></i><i></i>`;
    row.onclick = () => choose(i);
    list.append(row);
    return row;
  });

  function renderOverview() {
    const done = jobs.filter(complete).length;
    get('[data-count]').textContent = jobs.length;
    get('[data-wait]').textContent = jobs.length - done;
    get('[data-sent]').textContent = done;
    get('.pf-ring').style.setProperty('--sent', done / jobs.length * 100 + '%');
    rows.forEach((row, i) => {
      const job = jobs[i];
      row.setAttribute('aria-pressed', i === index);
      const labels = ['受注', '法務', '経理', '通知'];
      row.querySelectorAll('i').forEach((icon, n) => {
        const state = stages(job)[n];
        icon.dataset.state = state === null ? 'idle' : state ? 'done' : 'pending';
        icon.setAttribute('aria-hidden', 'true');
        labels[n] += state === null ? '未着手' : state ? '完了' : '承認待ち';
      });
      row.setAttribute('aria-label', [job.name, job.id, ...labels].join('、'));
    });
    const job = jobs[index];
    get('.pf-brief small').textContent = job.name + '　/　' + job.id;
    get('.pf-brief b').textContent = complete(job) ? '顧客担当へ通知しました' :
      !job.legal && !job.finance ? '法務・経理の承認待ち' :
      job.legal ? '経理の佐藤さんが金額を照合中' : '法務の青木さんが契約書を確認中';
    get('.pf-brief').classList.toggle('is-done', complete(job));
  }

  function renderReview(job) {
    const sent = review === 'target';
    const legal = review === 'legal';
    const approved = job[review];
    const title = sent ? '顧客担当に通知しました' : legal ? '契約書の確認' : '金額の照合';
    const info = sent ? ['Slack', '# 導入サポート'] : legal ? ['法務 ・ 青木', 'Google Docs'] : ['経理 ・ 佐藤', 'Google Sheets'];
    const fields = legal ? [['契約書', job.id + '.docx'], ['契約プラン', job.plan], ['契約期間', '12か月']] :
      [['受注金額', job.amount], ['売上台帳', job.amount], ['差額', '¥0']];
    details.innerHTML = `
      <p>${info.join('　/　')}</p>
      <h3>${title}</h3>
      ${sent ? `<blockquote><b>PLY Flow　 · 　自動通知</b><br>${job.name}（${job.id}）の契約書と金額を確認しました。初回ミーティングの日程を調整してください。</blockquote>` :
        `<dl>${fields.map(([label,value]) => `<dt>${label}</dt><dd>${value}</dd>`).join('')}</dl>`}
      <small>${sent ? 'すべての工程が完了しました。' : approved ? '承認済みです。' :
        job.legal || job.finance ? 'この承認で顧客担当に自動通知します。' :
          'もう一方の承認がそろうまで通知は保留されます。'}</small>`;
    action.textContent = sent ? 'もう一度試す ↺' : complete(job) ? '通知を見る →' : approved ?
      (legal ? '経理' : '法務') + 'の確認へ →' : (legal ? '契約書' : '金額') + 'を承認する ✓';
  }

  function render() {
    const job = jobs[index];
    select.selectedIndex = index;
    renderOverview();
    const states = stages(job);
    const count = states.filter(Boolean).length;
    get('.pf-completion progress').value = count;
    get('.pf-completion span').textContent = count + ' / 4 工程完了';
    nodes[0].querySelector('small').textContent = job.plan + ' ・ ' + job.amount;
    nodes.forEach((node, n) => {
      node.dataset.state = states[n] === null ? 'idle' : states[n] ? 'done' : 'pending';
      if (n === 3) node.querySelector('strong').textContent = complete(job) ? '通知済み' : '承認待ち ' + (count - 1) + '/2';
      if (node.matches('button')) {
        node.setAttribute('aria-pressed', review === node.dataset.task);
        node.querySelector('strong').textContent = states[n] ? '承認済み' : '要承認';
      }
    });
    paths.forEach((path, i) => {
      path.dataset.state = i < 2 ? nodes[i + 1].dataset.state : nodes[3].dataset.state;
    });
    renderReview(job);
  }
  function choose(i) {
    index = i;
    review = nextReview(jobs[i]);
    render();
  }
  select.onchange = () => choose(select.selectedIndex);
  get('.pf-reset').onclick = () => {
    jobs[index] = { ...initial[index] };
    choose(index);
  };
  map.querySelectorAll('button').forEach(node => {
    node.onclick = () => {
      review = node.dataset.task;
      render();
      const inspector = get('.pf-inspector');
      if (inspector.getBoundingClientRect().bottom > innerHeight - 60) {
        inspector.scrollIntoView({ block: 'end' });
      }
    };
  });
  action.onclick = () => {
    if (review === 'target') {
      jobs[index].legal = jobs[index].finance = false;
      choose(index);
      return;
    }
    jobs[index][review] = true;
    review = nextReview(jobs[index]);
    render();
  };
  render();

  // Use the rendered card edges in SVG pixel space, also after font or layout changes.
  function connect() {
    const origin = map.getBoundingClientRect();
    const vertical = getComputedStyle(map).getPropertyValue('--vertical').trim() === '1';
    const rects = nodes.map(node => node.getBoundingClientRect());
    [[0,1],[0,2],[1,3],[2,3]].forEach(([from,to], i) => {
      const a = rects[from], b = rects[to];
      const x = (vertical ? a.left + a.width / 2 : a.right) - origin.left;
      const y = (vertical ? a.bottom : a.top + a.height / 2) - origin.top;
      const X = (vertical ? b.left + b.width / 2 : b.left) - origin.left;
      const Y = (vertical ? b.top : b.top + b.height / 2) - origin.top;
      const dx = (X - x) * .56, dy = (Y - y) * .56;
      const control = vertical ? [x, y+dy, X, Y-dy] : [x+dx, y, X-dx, Y];
      paths[i].setAttribute('d', `M${x} ${y} C${control.join(' ')} ${X} ${Y}`);
    });
  }
  const observer = new ResizeObserver(connect);
  [map, ...nodes].forEach(el => observer.observe(el));
  connect();
}

setupDemo();

addEventListener('load', () => rellax?.refresh(), { once: true });
addEventListener('pagehide', () => rellax?.destroy(), { once: true });

const calendar = document.querySelector('.pf-calendar');
const days = calendar.querySelector('.pf-calendar__days');
const [prev, next] = calendar.querySelectorAll('header button');
const status = calendar.querySelector('[role=status]');
const today = new Date();
const month = new Date(today.getFullYear(), today.getMonth(), 1);
function showMonth() {
  days.replaceChildren();
  const y = month.getFullYear(), m = month.getMonth();
  prev.disabled = month < today;
  calendar.querySelector('header b').textContent = y + '年 ' + (m+1) + '月';
  status.textContent = '候補日をお選びください';
  for (let i = 0; i < month.getDay(); i++) days.append(document.createElement('span'));
  for (let d = 1; d <= new Date(y,m+1,0).getDate(); d++) {
    const date = new Date(y,m,d);
    const open = date > today && ![0,6].includes(date.getDay()) && d % 3 !== 0;
    const cell = document.createElement(open ? 'button' : 'span');
    cell.textContent = d;
    if (open) {
      cell.setAttribute('aria-pressed','false');
      cell.onclick = () => {
        days.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
        cell.setAttribute('aria-pressed','true');
        status.textContent = (m+1) + '月' + d + '日　14:00〜14:30（日本時間）';
      };
    }
    days.append(cell);
  }
  if (!days.querySelector('button')) status.textContent = '今月は満席です。次の月をご覧ください。';
}
prev.onclick = () => { month.setMonth(month.getMonth()-1); showMonth(); };
next.onclick = () => { month.setMonth(month.getMonth()+1); showMonth(); };
showMonth();

// One set of durations drives both stacked bars, totals and the selected stage.
const chart = document.querySelector('.pf-chart');
const phases = [...chart.querySelectorAll('.pf-legend button')];
const durations = phases.map(button => button.dataset.days.split(',').map(Number));
const totals = [0,1].map(period => durations.reduce((sum,days) => sum + days[period], 0));
const reasons = [
  '営業が登録した顧客情報を台帳にも反映。二重入力と照合作業を減らします。',
  'プランに応じて担当者と期限を設定。営業から個別に依頼する時間を減らします。',
  '法務と経理に同時に依頼。各3日かかる確認を並行して進めます。',
  '両方の承認がそろうとSlackに通知。顧客担当はすぐに日程調整に移れます。'
];
chart.style.setProperty('--days',Math.max(...totals));
document.querySelector('[data-before]').textContent = totals[0];
document.querySelector('[data-after]').textContent = totals[1];
const bars = [...chart.querySelectorAll('.pf-metric div')];
bars.forEach((bar,period) => {
  phases.forEach((button,i) => {
    const segment = document.createElement('button');
    const days = durations[i][period];
    segment.style.width = (days / Math.max(...totals) * 100) + '%';
    segment.textContent = days;
    segment.setAttribute('aria-label', (period ? '導入後' : '導入前') + button.textContent + days + '日');
    segment.onclick = () => selectPhase(i);
    bar.append(segment);
  });
});
function selectPhase(index) {
  const [before,after] = durations[index];
  phases.forEach((button,i) => {
    for (const control of [button,...bars.map(bar => bar.children[i])]) {
      control.setAttribute('aria-pressed',String(i === index));
    }
  });
  const heading = document.createElement('b');
  heading.textContent = phases[index].textContent + '　' + before + '日 → ' + after + '日';
  chart.querySelector('.pf-insight').replaceChildren(heading,reasons[index]);
}
phases.forEach((button,i) => button.onclick = () => selectPhase(i));
selectPhase(2);

const play = document.querySelector('.pf-run');
const path = document.querySelector('.pf-route');
const steps = [...path.children].filter(node => !node.classList.contains('pf-wire'));
const captions = [
  '営業がSalesforceで案件 FG-024 を受注に変更します。',
  'PLYが案件情報を読み取り、プランに応じて担当者を決めます。',
  '法務と経理に同時に依頼。どちらも同じ案件番号で確認します。',
  '両方が承認したら、Slackで顧客担当に日程調整を依頼します。'
];
const playback = document.querySelector('.pf-playback');
let phase = 0;
let timer;
function advanceFlow() {
  const done = phase === steps.length;
  path.classList.toggle('playing',!done);
  steps.forEach((node,i) => {
    node.classList.toggle('current',i === phase);
    node.classList.toggle('pending',i > phase);
  });
  if (done) {
    playback.textContent = '連携完了　／　受注から顧客担当への引き継ぎまで、1件の流れを確認しました。';
    play.textContent = '↻　もう一度再生';
    phase = 0;
    timer = null;
    return;
  }
  playback.textContent = (phase+1) + ' / 4　' + captions[phase];
  phase++;
  if (prefersReducedMotion) play.textContent = phase === steps.length ? '完了する' : '次の工程へ →';
  else {
    play.textContent = 'Ⅱ　一時停止';
    timer = setTimeout(advanceFlow, 2300);
  }
}
play.onclick = () => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
    phase--;
    play.textContent = '▶　再開する';
    path.classList.remove('playing');
  } else advanceFlow();
};
if (prefersReducedMotion) play.textContent = '連携を順に見る →';
