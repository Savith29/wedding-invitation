// ─── INIT ────────────────────────────────────────────
const params = new URLSearchParams(window.location.search);
const GUEST  = params.get('name') || CONFIG.defaultGuestName;
let currentLang = 'en';
let isDark = false;
let screenshotDataURL = '';

// ─── LANGUAGE TOGGLE ────────────────────────────────
function applyLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  document.getElementById('langBtn').textContent = lang === 'si' ? 'EN' : 'SI';
  document.querySelectorAll('[data-si][data-en]').forEach(el => {
    const val = el.getAttribute('data-' + lang);
    if (val !== null) el.innerHTML = val;
  });
  // Rebuild timeline for lang
  buildTimeline();
}
window.toggleLang = () => applyLang(currentLang === 'en' ? 'si' : 'en');

// ─── DARK MODE ───────────────────────────────────────
window.toggleDark = function() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.getElementById('darkModeBtn').textContent = isDark ? '☀️' : '🌙';
};

// ─── REALISTIC PETALS (Canvas) ──────────────────────
(function initPetals() {
  const canvas = document.getElementById('petalsCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, petals = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#E8C8A0','#F5D5B5','#C49A6C','#FDEBD0','#D4A574','#E8B88A'];

  function makePetal() {
    return {
      x:       Math.random() * W,
      y:       -40,
      r:       6 + Math.random() * 10,
      rot:     Math.random() * Math.PI * 2,
      rotV:    (Math.random() - 0.5) * 0.04,
      vx:      (Math.random() - 0.5) * 1.2,
      vy:      1.2 + Math.random() * 1.8,
      color:   COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: 0.1 + Math.random() * 0.25,
      wobble:  Math.random() * Math.PI * 2,
      wobbleS: 0.02 + Math.random() * 0.03,
    };
  }

  for (let i = 0; i < 30; i++) {
    const p = makePetal();
    p.y = Math.random() * H;
    petals.push(p);
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.opacity;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.r, p.r * 1.6, 0, 0, Math.PI * 2);
    const grad = ctx.createRadialGradient(0, -p.r*0.3, 0, 0, 0, p.r);
    grad.addColorStop(0, '#FFF5E8');
    grad.addColorStop(1, p.color);
    ctx.fillStyle = grad;
    ctx.fill();
    // vein
    ctx.beginPath();
    ctx.moveTo(0, -p.r * 1.4);
    ctx.lineTo(0, p.r * 1.4);
    ctx.strokeStyle = 'rgba(180,120,60,0.15)';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    petals.forEach((p, i) => {
      p.wobble += p.wobbleS;
      p.x  += p.vx + Math.sin(p.wobble) * 0.8;
      p.y  += p.vy;
      p.rot += p.rotV;
      drawPetal(p);
      if (p.y > H + 40) petals[i] = makePetal();
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ─── WELCOME ─────────────────────────────────────────
document.getElementById('namesDisplay').innerHTML =
  `${CONFIG.groomName} <span class="amp">&</span> ${CONFIG.brideName}`;
document.getElementById('welcomeGuest').innerHTML =
  `Welcome, <span>${GUEST}</span>`;

const photoEl = document.getElementById('couplephoto');
if (CONFIG.couplePhoto) {
  photoEl.innerHTML = `<img class="couple-photo-ring" src="${CONFIG.couplePhoto}" alt="Couple">`;
} else {
  photoEl.innerHTML = `<div class="couple-photo-placeholder">
    <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24">
      <circle cx="9" cy="7" r="3"/><path d="M3 21v-2a6 6 0 0 1 9-5.2"/>
      <circle cx="16" cy="10" r="3"/><path d="M21 21v-2a6 6 0 0 0-6-6"/>
    </svg>
    Add photo in CONFIG.couplePhoto</div>`;
}

// ─── INVITATION CARD ─────────────────────────────────
document.getElementById('cardNames').innerHTML =
  `${CONFIG.groomFull} <em>&</em> ${CONFIG.brideFull}`;
const wDate   = new Date(CONFIG.weddingDate + 'T12:00:00');
const dateStr = wDate.toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
document.getElementById('cardDate') .textContent = `${dateStr} · ${CONFIG.weddingTime}`;
document.getElementById('cardVenue').textContent = CONFIG.weddingVenue;
document.getElementById('mapsBtn') .href         = CONFIG.googleMapsURL;

const deadline = new Date(wDate); deadline.setDate(deadline.getDate() - 14);
document.getElementById('rsvpDeadline').textContent =
  deadline.toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' });

// ─── SAVE TO CALENDAR ────────────────────────────────
window.saveToCalendar = function() {
  const start = CONFIG.weddingDate.replace(/-/g,'') + 'T100000';
  const end   = CONFIG.weddingDate.replace(/-/g,'') + 'T180000';
  const title = encodeURIComponent(`${CONFIG.groomName} & ${CONFIG.brideName} Wedding`);
  const loc   = encodeURIComponent(CONFIG.weddingVenue);
  const url   = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&location=${loc}`;

  // Also offer Apple Calendar via .ics download
  const ics = [
    'BEGIN:VCALENDAR','VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART:${start}`,`DTEND:${end}`,
    `SUMMARY:${decodeURIComponent(title)}`,
    `LOCATION:${CONFIG.weddingVenue}`,
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');

  const choice = confirm(
    '📅 Save to Calendar\n\nOK → Google Calendar\nCancel → Download .ics (Apple Calendar / Outlook)'
  );
  if (choice) {
    window.open(url, '_blank');
  } else {
    const blob = new Blob([ics], { type:'text/calendar' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'wedding-invitation.ics';
    a.click();
  }
};

// ─── WHATSAPP SHARE ──────────────────────────────────
window.shareWhatsApp = function() {
  const pageURL = window.location.href;
  const msg = CONFIG.whatsappShareMsg(
    CONFIG.groomName, CONFIG.brideName,
    `${dateStr} · ${CONFIG.weddingTime}`,
    CONFIG.weddingVenue, pageURL
  );
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
};

// ─── SCREENSHOT ──────────────────────────────────────
window.takeScreenshot = function() {
  const card = document.querySelector('#invitation .card');
  html2canvas(card, {
    scale: 2, useCORS: true,
    backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--card-bg').trim() || '#fff'
  }).then(canvas => {
    screenshotDataURL = canvas.toDataURL('image/png');
    document.getElementById('screenshotPreview').src = screenshotDataURL;
    document.getElementById('screenshotOverlay').classList.add('show');
  }).catch(() => alert('Screenshot failed. Try on desktop Chrome.'));
};
window.downloadScreenshot = function() {
  const a = document.createElement('a');
  a.href = screenshotDataURL;
  a.download = `${CONFIG.groomName}_${CONFIG.brideName}_invitation.png`;
  a.click();
};
window.closeScreenshot = function() {
  document.getElementById('screenshotOverlay').classList.remove('show');
};

// ─── BACKGROUND MUSIC ─────────────────────────────────
const audio = new Audio();
audio.src  = CONFIG.musicURL;
audio.loop = true;
audio.volume = 0.4;
let musicPlaying = false;
let muted = false;

window.toggleMusic = function() {
  if (!musicPlaying) {
    audio.play().catch(() => {});
    musicPlaying = true;
    document.getElementById('musicBar').classList.add('visible');
    document.getElementById('musicLabel').textContent = `🎵 ${CONFIG.groomName} & ${CONFIG.brideName} — Wedding Music`;
  } else {
    audio.pause();
    musicPlaying = false;
    document.getElementById('musicBar').classList.remove('visible');
  }
};
window.setVol = function(v) {
  audio.volume = parseFloat(v);
  muted = false;
  document.getElementById('muteBtn').textContent = 'Mute';
};
window.toggleMute = function() {
  muted = !muted;
  audio.muted = muted;
  document.getElementById('muteBtn').textContent = muted ? 'Unmute' : 'Mute';
};

// Auto-play on first user interaction (browser policy)
document.body.addEventListener('click', function tryPlay() {
  if (!musicPlaying) {
    audio.play().then(() => {
      musicPlaying = true;
      document.getElementById('musicBar').classList.add('visible');
      document.getElementById('musicLabel').textContent = `🎵 ${CONFIG.groomName} & ${CONFIG.brideName} — Wedding Music`;
    }).catch(() => {});
  }
  document.body.removeEventListener('click', tryPlay);
}, { once: true });

// ─── COUNTDOWN ───────────────────────────────────────
function updateCountdown() {
  const diff = new Date(CONFIG.weddingDate + 'T12:00:00').getTime() - Date.now();
  if (diff <= 0) { ['days','hours','mins','secs'].forEach(u => document.getElementById('cd-'+u).textContent='00'); return; }
  document.getElementById('cd-days') .textContent = String(Math.floor(diff/86400000)).padStart(2,'0');
  document.getElementById('cd-hours').textContent = String(Math.floor((diff%86400000)/3600000)).padStart(2,'0');
  document.getElementById('cd-mins') .textContent = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
  document.getElementById('cd-secs') .textContent = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ─── AGENDA ──────────────────────────────────────────
function buildTimeline() {
  const now = new Date();
  const tl  = document.getElementById('timelineEl');
  tl.innerHTML = '';
  let nextIdx = -1;
  CONFIG.agenda.forEach((item, i) => {
    const [h, m] = item.time.replace(/ AM| PM/,'').split(':').map(Number);
    const isPM = item.time.includes('PM');
    const d = new Date(CONFIG.weddingDate + 'T' + String((h%12)+(isPM?12:0)).padStart(2,'0')+':'+String(m).padStart(2,'0')+':00');
    if (d > now && nextIdx < 0) nextIdx = i;
  });
  CONFIG.agenda.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'timeline-item' + (i === nextIdx ? ' active' : '');
    const eventName = currentLang === 'si' ? item.eventSi : item.eventEn;
    div.innerHTML = `<div class="tl-time">${item.time}</div><div class="tl-event">${eventName}</div><div class="tl-desc">${item.desc}</div>`;
    tl.appendChild(div);
  });
}
buildTimeline();

// ─── GALLERY ─────────────────────────────────────────
(function() {
  const grid = document.getElementById('galleryGrid');
  const likes = {};
  CONFIG.photos.forEach((url, i) => {
    likes[i] = 0;
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = url
      ? `<img src="${url}" alt="Photo ${i+1}" loading="lazy">
         <div class="gallery-overlay">
           <button class="like-btn" id="like-${i}" onclick="toggleLike(${i})">
             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C49A6C" stroke-width="2">
               <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
             </svg>
             <span id="lcount-${i}">0</span>
           </button>
         </div>`
      : `<div class="gallery-placeholder">
           <svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24">
             <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
             <polyline points="21 15 16 10 5 21"/>
           </svg>
           Photo ${i+1}</div>`;
    grid.appendChild(item);
  });
  window.toggleLike = function(i) {
    likes[i] = likes[i] ? 0 : 1;
    document.getElementById('like-'+i).classList.toggle('liked', !!likes[i]);
    document.getElementById('lcount-'+i).textContent = likes[i] || '0';
  };
})();

// ─── DRESS CODE ──────────────────────────────────────
const swatchRow = document.getElementById('swatchRow');
CONFIG.dressCodes.forEach(dc => {
  swatchRow.innerHTML += `<div class="swatch"><div class="swatch-circle" style="background:${dc.color}"></div><span class="swatch-name">${dc.name}</span></div>`;
});
document.getElementById('dresscodeNote').textContent = CONFIG.dresscodeNote;

// ─── RSVP ────────────────────────────────────────────
let attendChoice = 'yes';
window.selectAttend = (val) => {
  attendChoice = val;
  document.getElementById('btnYes').classList.toggle('selected', val==='yes');
  document.getElementById('btnNo') .classList.toggle('selected', val==='no');
};
window.submitRSVP = async function() {
  const name   = document.getElementById('rsvpName').value.trim();
  const adults = document.getElementById('rsvpAdults').value;
  const kids   = document.getElementById('rsvpKids').value;
  const btn    = document.querySelector('.submit-btn');

  if (!name) { alert('Please enter your name. / කරුණාකර ඔබේ නම ඇතුළත් කරන්න.'); return; }

  // ── Button loading state ─────────────────────────
  btn.disabled    = true;
  btn.textContent = '⏳ Sending...';

  // ── Formspree check ──────────────────────────────
  if (!CONFIG.formspreeID || CONFIG.formspreeID === 'xAbCdEfG') {
    // Demo mode — no real ID set, just show popup
    btn.disabled    = false;
    btn.textContent = attendChoice==='yes' ? '✓ RSVP Confirmed!' : '✓ Response Sent';
    showRsvpModal(true);
    return;
  }

  try {
    const res = await fetch(`https://formspree.io/f/${CONFIG.formspreeID}`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        '👤 Guest Name':       name,
        '📅 Wedding':          `${CONFIG.groomFull} & ${CONFIG.brideFull}`,
        '✅ Attending':        attendChoice === 'yes' ? 'Yes — Coming!' : 'No — Cannot attend',
        '👥 Adults':           adults,
        '👧 Children':         kids,
        '🔗 Invitation Link':  window.location.href,
        '🕐 Submitted At':     new Date().toLocaleString('en-US', { dateStyle:'full', timeStyle:'short' }),
      })
    });

    const data = await res.json();

    if (res.ok && !data.error) {
      btn.textContent = attendChoice==='yes' ? '✓ RSVP Confirmed!' : '✓ Response Sent';
      showRsvpModal(true);
    } else {
      throw new Error(data.error || 'Submission failed');
    }

  } catch (err) {
    console.error('RSVP error:', err);
    btn.disabled    = false;
    btn.textContent = 'Confirm RSVP';
    alert('Something went wrong. Please try again or contact us directly.\n\nFormspree ID check කරන්න.');
  }
};

function showRsvpModal(success) {
  document.getElementById('modalIcon') .textContent = attendChoice==='yes' ? '🎉' : '💐';
  document.getElementById('modalTitle').textContent = attendChoice==='yes' ? 'See you there!' : 'We understand!';
  document.getElementById('modalText') .textContent = attendChoice==='yes' ? CONFIG.rsvpConfirmMsg : CONFIG.rsvpDeclineMsg;
  document.getElementById('modal').classList.add('show');
}
window.closeModal = () => document.getElementById('modal').classList.remove('show');

// ─── GUEST BOOK ──────────────────────────────────────
const msgs = [{ name:"Amali & Suresh", text:"Wishing you both a lifetime of love and laughter! 💕", date:"Just now" }];
function renderMessages() {
  document.getElementById('messagesList').innerHTML = msgs.map(m =>
    `<div class="message-card"><div class="message-author">💌 ${m.name}</div><div class="message-text">${m.text}</div><div class="message-date">${m.date}</div></div>`
  ).join('');
}
renderMessages();
window.addMessage = function() {
  const name = document.getElementById('gbName').value.trim();
  const msg  = document.getElementById('gbMsg').value.trim();
  if (!name || !msg) { alert('Please enter your name and message.'); return; }
  msgs.unshift({ name, text: msg, date: new Date().toLocaleString('en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}) });
  renderMessages();
  document.getElementById('gbName').value = '';
  document.getElementById('gbMsg').value  = '';
};

// ─── VOICE MESSAGE (MP3 Audio) ──────────────────────
const voiceAudio = document.getElementById('voiceAudio');
voiceAudio.src = CONFIG.voiceMessageURL;
let voicePlaying = false;

document.getElementById('playVoiceBtn').addEventListener('click', function() {
  if (!CONFIG.voiceMessageURL || CONFIG.voiceMessageURL === 'https://your-voice-message-url.mp3') {
    alert('Voice message MP3 URL not configured.\n\nකරුණාකර CONFIG.voiceMessageURL තුළ ඔබේ MP3 URL එක දාන්න.');
    return;
  }

  if (!voicePlaying) {
    voiceAudio.play().catch(e => {
      console.error('Audio playback failed:', e);
      alert('Could not play audio. Ensure the MP3 URL is correct and accessible.');
    });
    voicePlaying = true;
    document.getElementById('playIcon').style.display = 'none';
    document.getElementById('pauseIcon').style.display = '';
    document.getElementById('voiceMessage').textContent = '"Now playing our special message..."';
  } else {
    voiceAudio.pause();
    voicePlaying = false;
    document.getElementById('playIcon').style.display = '';
    document.getElementById('pauseIcon').style.display = 'none';
    document.getElementById('voiceMessage').textContent = '"Listening to our special message for you..."';
  }
});

voiceAudio.addEventListener('ended', function() {
  voicePlaying = false;
  document.getElementById('playIcon').style.display = '';
  document.getElementById('pauseIcon').style.display = 'none';
  document.getElementById('voiceMessage').textContent = '"Thank you for listening..."';
});

// ─── SCROLL REVEAL ───────────────────────────────────
const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
