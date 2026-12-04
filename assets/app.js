
let historyIndex = [];
let currentIndex = 0;

const $ = (sel) => document.querySelector(sel);

async function loadIndex(){
  const r = await fetch('./data/index.json', {cache:'no-store'});
  historyIndex = await r.json();
  const select = $('#dateSelect');
  historyIndex.forEach((item, i) => {
    const o = document.createElement('option');
    o.value = item.date;
    o.textContent = `${item.date} · ${item.title}`;
    select.appendChild(o);
  });
  const params = new URLSearchParams(location.search);
  const requested = params.get('date');
  currentIndex = Math.max(0, historyIndex.findIndex(x => x.date === requested));
  if(currentIndex < 0) currentIndex = 0;
  await loadDay(historyIndex[currentIndex].date, false);
}
async function loadDay(date, updateUrl=true){
  currentIndex = historyIndex.findIndex(x => x.date === date);
  const r = await fetch(`./data/${date}.json`, {cache:'no-store'});
  if(!r.ok) throw new Error('无法加载该日期数据');
  const d = await r.json();
  render(d);
  $('#dateSelect').value = date;
  $('#prevBtn').disabled = currentIndex >= historyIndex.length-1;
  $('#nextBtn').disabled = currentIndex <= 0;
  if(updateUrl){
    const url = new URL(location.href);
    url.searchParams.set('date', date);
    history.replaceState({},'',url);
  }
}
function render(d){
  document.title = `${d.date} 非银资金价格预测 | FUNDING DESK`;
  $('#dateLabel').textContent = `${d.date} ${d.weekday}`;
  $('#title').textContent = `非银资金价格预测｜${d.title}`;
  $('#mainline').textContent = `主线：${d.mainline}`;
  $('#quotes').innerHTML = d.quotes.map(q => `
    <div class="quote"><div class="quote-label">${q.label}</div>
    <div class="quote-main"><span class="quote-point">${q.point}</span><span class="quote-range">${q.range}</span></div></div>`).join('');
  $('#trendBadge').textContent = d.trend.badge;
  $('#trendText').textContent = d.trend.text;
  $('#scenarioBody').innerHTML = d.scenarios.map(s => `
    <tr class="${s.tone}">
      <td class="name">${s.name}</td><td class="prob">${s.prob}</td>
      <td>${s.trigger}</td><td><strong>${s.price}</strong></td>
    </tr>`).join('');
  $('#intraday').innerHTML = d.intraday.map(x=>`<li>${x}</li>`).join('');
  $('#checklist').innerHTML = d.checklist.map(x=>`<li>${x}</li>`).join('');
  $('#switch').innerHTML = `<strong>交易切换信号</strong>　${d.switch}`;
  $('#note').textContent = `口径备注：${d.note}`;
  $('#footerDate').textContent = d.date;
}
$('#dateSelect').addEventListener('change',e=>loadDay(e.target.value));
$('#prevBtn').addEventListener('click',()=>{ if(currentIndex < historyIndex.length-1) loadDay(historyIndex[currentIndex+1].date); });
$('#nextBtn').addEventListener('click',()=>{ if(currentIndex > 0) loadDay(historyIndex[currentIndex-1].date); });
loadIndex().catch(err => { document.body.innerHTML = `<div class="loading">${err.message}<br>请通过本地服务器或部署后的网址访问。</div>`; });
