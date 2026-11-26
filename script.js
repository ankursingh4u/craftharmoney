(function () {
  var GOLD = '#D4A657';
  var KLOOK = 'https://www.klook.com/';

  // Hero embers
  var heroVis = document.getElementById('heroVis');
  [8, 15, 22, 30, 37, 44, 51, 58, 64, 70, 77, 83, 89, 94].forEach(function (l, i) {
    var e = document.createElement('span');
    e.className = 'ch-ember';
    e.setAttribute('aria-hidden', 'true');
    var size = (3 + (i % 4)) + 'px';
    e.style.cssText = 'left:' + l + '%;width:' + size + ';height:' + size + ';background:' + GOLD +
      ';animation-duration:' + (5 + (i % 5) * 1.3).toFixed(1) + 's;animation-delay:' + ((i * 0.7) % 6).toFixed(1) +
      's;box-shadow:0 0 10px ' + GOLD;
    heroVis.appendChild(e);
  });

  // Marquees (content doubled so the loop is seamless)
  var dot = '<span aria-hidden="true" style="width:10px;height:10px;border-radius:50%;background:' + GOLD + ';align-self:center;flex:0 0 auto"></span>';
  var words = ['Silver', 'Gold', 'Copper', 'Clay', 'Sand', 'Jewellery'];
  var m1 = words.map(function (w) { return '<span>' + w + '</span>' + dot; }).join('');
  document.getElementById('marquee1').innerHTML = m1 + m1;
  var tags = ['Small groups', 'All materials included', 'Coming soon on Klook', 'Take your piece home'];
  var m2 = tags.map(function (t) { return '<span>' + t + '</span><span>·</span>'; }).join('');
  document.getElementById('marquee2').innerHTML = m2 + m2;

  // "On the rail" pieces
  var items = [
    { id: 'g1', cat: 'gold', kind: 'ring', name: 'Gold band', color: '#D4A657' },
    { id: 'g2', cat: 'gold', kind: 'pendant', name: 'Gold drop pendant', color: '#C8963E' },
    { id: 'g3', cat: 'gold', kind: 'earrings', name: 'Gold hoops', color: '#D4A657' },
    { id: 's1', cat: 'silver', kind: 'ring', name: 'Sterling silver ring', color: '#B9BEC6' },
    { id: 's2', cat: 'silver', kind: 'pendant', name: 'Silver pendant', color: '#A9AFB8' },
    { id: 's3', cat: 'silver', kind: 'earrings', name: 'Silver hoops', color: '#B9BEC6' },
    { id: 'c1', cat: 'copper', kind: 'ring', name: 'Hammered copper ring', color: '#C46A3A' },
    { id: 'c2', cat: 'copper', kind: 'cuff', name: 'Copper cuff', color: '#C46A3A' },
    { id: 'p1', cat: 'pottery', kind: 'pot', name: 'Glazed clay pot', color: '#A9603F' },
    { id: 'a1', cat: 'sand', kind: 'bottle', name: 'Sand-art bottle', color: '#C0643E' }
  ];
  var cats = [['all', 'All pieces'], ['gold', 'Gold'], ['silver', 'Silver'], ['copper', 'Copper'], ['pottery', 'Pot making'], ['sand', 'Sand art']];
  var count = function (c) { return c === 'all' ? items.length : items.filter(function (i) { return i.cat === c; }).length; };

  function pieceSvg(kind, c) {
    switch (kind) {
      case 'ring': return '<svg width="70" height="70" viewBox="0 0 70 70" aria-hidden="true"><circle cx="35" cy="38" r="22" fill="none" stroke="' + c + '" stroke-width="9"></circle><path d="M24 22 a16 16 0 0 1 14 -6" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.7"></path></svg>';
      case 'pendant': return '<svg width="70" height="90" viewBox="0 0 70 90" aria-hidden="true"><path d="M35 0 V20" stroke="' + c + '" stroke-width="2"></path><path d="M35 22 C 18 40, 18 62, 35 80 C 52 62, 52 40, 35 22 Z" fill="' + c + '"></path><path d="M30 40 c-3 8 -3 16 0 24" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.6"></path></svg>';
      case 'earrings': return '<svg width="70" height="80" viewBox="0 0 70 80" aria-hidden="true"><path d="M22 0 V30 M48 0 V30" stroke="' + c + '" stroke-width="2"></path><circle cx="22" cy="44" r="13" fill="none" stroke="' + c + '" stroke-width="5"></circle><circle cx="48" cy="44" r="13" fill="none" stroke="' + c + '" stroke-width="5"></circle></svg>';
      case 'cuff': return '<svg width="80" height="70" viewBox="0 0 80 70" aria-hidden="true"><path d="M10 40 C 10 12, 70 12, 70 40" fill="none" stroke="' + c + '" stroke-width="14" stroke-linecap="round"></path><g fill="#7E3B1C"><circle cx="22" cy="28" r="2"></circle><circle cx="34" cy="22" r="2"></circle><circle cx="46" cy="22" r="2"></circle><circle cx="58" cy="28" r="2"></circle></g></svg>';
      case 'pot': return '<svg width="80" height="100" viewBox="0 0 80 100" aria-hidden="true"><path d="M26 0 L20 30 M54 0 L60 30" stroke="#8A6A4A" stroke-width="1.6"></path><path d="M24 30 h32 c-2 6 -2 10 4 16 c14 14 12 36 -6 48 h-28 c-18 -12 -20 -34 -6 -48 c6 -6 6 -10 4 -16 z" fill="' + c + '"></path><path d="M22 60 h36" stroke="#F6EEDF" stroke-width="3" opacity="0.6"></path></svg>';
      case 'bottle': return '<svg width="60" height="100" viewBox="0 0 60 100" aria-hidden="true"><path d="M30 0 V12" stroke="#8A6A4A" stroke-width="1.6"></path><rect x="24" y="12" width="12" height="16" fill="#8A6A4A"></rect><path d="M24 28 c0 8 -16 12 -16 26 v34 c0 6 4 10 10 10 h24 c6 0 10 -4 10 -10 v-34 c0 -14 -16 -18 -16 -26 z" fill="#F6EEDF" stroke="#C9BBA6" stroke-width="1.5"></path><path d="M9 82 h42 v8 c0 5 -4 8 -9 8 h-24 c-5 0 -9 -3 -9 -8 z" fill="#C0643E"></path><path d="M9 72 h42 v10 h-42 z" fill="#D4A657"></path><path d="M9 62 h42 v10 h-42 z" fill="#2F7F79"></path><path d="M10 54 h40 v8 h-41 z" fill="#C9748A"></path></svg>';
    }
    return '';
  }

  var hook = '<svg width="30" height="40" viewBox="0 0 30 40" aria-hidden="true"><path d="M15 2 a6 6 0 1 1 -6 6" fill="none" stroke="#B08A60" stroke-width="2.4" stroke-linecap="round"></path><path d="M15 14 V40" stroke="#C8963E" stroke-width="1.2"></path></svg>';
  var rail = document.getElementById('railItems');
  var caption = document.getElementById('caption');
  var itemEls = items.map(function (it) {
    var a = document.createElement('a');
    a.className = 'tk-item';
    a.href = KLOOK;
    a.setAttribute('aria-label', it.name + ', Price coming soon');
    a.style.cssText = 'display:flex;flex-direction:column;align-items:center;width:84px;text-decoration:none';
    a.innerHTML = '<span class="tk-swing" style="display:flex;flex-direction:column;align-items:center">' + hook + pieceSvg(it.kind, it.color) + '</span>';
    var show = function () { caption.textContent = it.name + '  ·  Price coming soon'; };
    a.addEventListener('mouseenter', show);
    a.addEventListener('focus', show);
    rail.appendChild(a);
    return { el: a, it: it };
  });

  var chipsEl = document.getElementById('chips');
  var chipEls = cats.map(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tk-chip';
    b.style.cssText = 'display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 10px 8px 18px;border-radius:999px;border:1px solid #5A4E40;background:#1A1714;color:#F2EBE0;font-family:Manrope,sans-serif;font-size:15px;font-weight:600;cursor:pointer;box-shadow:none';
    b.innerHTML = c[1] + ' <span class="tk-count" style="min-width:24px;height:24px;border-radius:12px;background:#2A241F;color:#D4A657;font-size:12px;display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums">' + count(c[0]) + '</span>';
    b.addEventListener('click', function () { setFilter(c[0]); });
    chipsEl.appendChild(b);
    return { el: b, id: c[0] };
  });

  function setFilter(f) {
    chipEls.forEach(function (c) {
      var on = c.id === f;
      c.el.classList.toggle('is-on', on);
      c.el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    itemEls.forEach(function (x) {
      x.el.classList.toggle('is-off', !(f === 'all' || x.it.cat === f));
    });
    caption.textContent = 'Hover a piece to see it';
    document.getElementById('visibleCount').textContent = count(f);
  }
  setFilter('all');

  // "Pick a workshop" card fan
  var cards = [
    { title: 'Silver\nSmith', bg: '#7D838C', ink: '#FFFFFF', rot: '-12deg', y: '40px', z: 1, photo: 'Silver ring', kind: 'ring', metal: '#E4E7EB' },
    { title: 'Copper\nForge', bg: '#C2562B', ink: '#FFFFFF', rot: '-6deg', y: '12px', z: 2, photo: 'Hammered copper cuff', kind: 'cuff', metal: '#F0A274' },
    { title: 'Gold\nRing', bg: '#E2B13C', ink: '#2A1A06', rot: '0deg', y: '0px', z: 3, photo: 'Gold ring', kind: 'ring', metal: '#FFF0C2' },
    { title: 'Clay\nWheel', bg: '#7A1F2B', ink: '#FFFFFF', rot: '6deg', y: '12px', z: 2, photo: 'Glazed clay pot', kind: 'pot', metal: '#C98B62' },
    { title: 'Sand\nArt', bg: '#2F7F79', ink: '#FFFFFF', rot: '12deg', y: '40px', z: 1, photo: 'Sand-art bottle', kind: 'bottle', metal: '#F6EEDF' }
  ];
  function cardSvg(kind, m) {
    switch (kind) {
      case 'ring': return '<svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="106" rx="34" ry="6" fill="rgba(0,0,0,0.22)"></ellipse><circle cx="60" cy="58" r="34" fill="none" stroke="' + m + '" stroke-width="14"></circle><path class="tk-glint" d="M36 38 a30 30 0 0 1 22 -12" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"></path></svg>';
      case 'cuff': return '<svg width="140" height="120" viewBox="0 0 140 120" aria-hidden="true"><ellipse cx="70" cy="106" rx="44" ry="6" fill="rgba(0,0,0,0.22)"></ellipse><path d="M20 76 C 20 22, 120 22, 120 76" fill="none" stroke="' + m + '" stroke-width="22" stroke-linecap="round"></path><g fill="#7E3B1C"><circle cx="36" cy="52" r="3"></circle><circle cx="54" cy="40" r="3"></circle><circle cx="72" cy="37" r="3"></circle><circle cx="90" cy="40" r="3"></circle><circle cx="106" cy="52" r="3"></circle></g><path class="tk-glint" d="M40 38 C 52 28, 70 25, 86 28" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"></path></svg>';
      case 'pot': return '<svg width="120" height="140" viewBox="0 0 120 140" aria-hidden="true"><ellipse cx="60" cy="130" rx="36" ry="6" fill="rgba(0,0,0,0.25)"></ellipse><path d="M38 20 h44 c-3 8 -3 14 6 22 c20 20 17 50 -9 70 h-38 c-26 -20 -29 -50 -9 -70 c9 -8 9 -14 6 -22 z" fill="' + m + '"></path><ellipse cx="60" cy="20" rx="22" ry="5" fill="#3A1A10"></ellipse><path d="M30 72 h60 M28 86 h64" stroke="#F6EEDF" stroke-width="3" opacity="0.5"></path><path class="tk-glint" d="M44 50 c-6 14 -6 30 0 44" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"></path></svg>';
      case 'bottle': return '<svg width="100" height="150" viewBox="0 0 100 150" aria-hidden="true"><ellipse cx="50" cy="142" rx="30" ry="5" fill="rgba(0,0,0,0.25)"></ellipse><rect x="40" y="8" width="20" height="18" rx="3" fill="#8A6A4A"></rect><path d="M40 26 c0 12 -26 18 -26 40 v56 c0 10 6 16 16 16 h40 c10 0 16 -6 16 -16 v-56 c0 -22 -26 -28 -26 -40 z" fill="#F6EEDF" stroke="#FFFFFF" stroke-width="2"></path><path d="M15 116 h70 v6 c0 10 -6 16 -16 16 h-38 c-10 0 -16 -6 -16 -16 z" fill="#C0643E"></path><path d="M15 100 Q 32 94 50 100 T 85 98 v18 h-70 z" fill="#D4A657"></path><path d="M15 84 Q 32 90 50 84 T 85 86 v14 h-70 z" fill="#C9748A"></path><path d="M16 70 Q 32 64 50 70 T 84 68 v16 h-68 z" fill="#E9DCC2"></path><path class="tk-glint" d="M26 60 c-4 8 -4 20 -2 30" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"></path></svg>';
    }
    return '';
  }
  var cardsEl = document.getElementById('cards');
  cards.forEach(function (c) {
    var a = document.createElement('a');
    a.className = 'tk-card';
    a.href = KLOOK;
    a.style.cssText = 'display:block;width:250px;margin:0 -14px;text-decoration:none;color:#141012;position:relative;z-index:' + c.z;
    a.innerHTML =
      '<span class="tk-card-in" style="display:flex;flex-direction:column;position:relative;height:380px;border-radius:22px;background:' + c.bg + ';overflow:hidden;transform:translateY(' + c.y + ') rotate(' + c.rot + ');box-shadow:0 18px 30px -18px rgba(20,16,18,.4)">' +
        '<span style="position:absolute;top:22px;left:18px;right:18px;font-family:Anton,Impact,sans-serif;font-size:58px;line-height:0.9;text-transform:uppercase;color:' + c.ink + ';white-space:pre-line">' + c.title + '</span>' +
        '<span role="img" aria-label="' + c.photo + '" style="position:absolute;left:30px;right:30px;bottom:64px;height:190px;border-radius:14px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.35)">' +
          '<span class="tk-float" style="display:flex">' + cardSvg(c.kind, c.metal) + '</span>' +
        '</span>' +
        '<span style="position:absolute;top:14px;right:14px;width:30px;height:30px;border-radius:50%;background:#FFFFFF;display:flex;align-items:center;justify-content:center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#141012" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path></svg></span>' +
        '<span style="position:absolute;left:18px;bottom:20px;font-family:Manrope,sans-serif;font-weight:700;font-size:15px;color:' + c.ink + '">Price coming soon</span>' +
        '<span style="position:absolute;right:14px;bottom:12px;width:42px;height:42px;border-radius:50%;background:#0E0C0A;display:flex;align-items:center;justify-content:center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg></span>' +
      '</span>';
    cardsEl.appendChild(a);
  });
})();
