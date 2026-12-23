// Marks today on the year. The seasons are read from the page and the days are counted by the app's own engine (../engine/nokhatha.js).
(function () {
  'use strict';
  const year = document.querySelector('.year'), say = document.getElementById('today'), rows = [...year.querySelectorAll('li')];
  const here = document.currentScript.src, d = new Date(), two = (n) => ('0' + n).slice(-2), today = d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
  import(new URL('../engine/nokhatha.js', here).href).then((E) => {
    const now = E.seasonAt(today, rows.map((r) => ({ id: r.dataset.id, start: r.dataset.start }))), name = (id) => year.querySelector(`[data-id="${id}"] b`).textContent;
    const words = say.dataset.days.split('|'), n = now.daysLeft, ar = document.documentElement.lang === 'ar';
    const left = n === 1 ? words[1] : n === 2 ? words[2] : n + ' ' + (ar && n > 10 ? words[4] : words[3]);
    say.textContent = say.dataset.left.replace('{d}', d.getDate() + ' ' + say.dataset.months.split('|')[d.getMonth()]).replace('{s}', name(now.id)).replace('{n}', left).replace('{t}', name(now.nextId)); say.hidden = false;
    const row = rows[now.index], bar = row.querySelector('svg'), line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('class', 't'); line.setAttribute('d', `M0 ${now.dayIn - .5}H44`); bar.append(line); row.classList.add('now');
  }).catch(() => { /* the year stands without today */ });
}());
