const $ = (id) => document.getElementById(id)
const phone = window.pages ? !!window.pages.joinID : ['/p', '/phone'].includes(location.pathname)
const titles = ['星轨穿梭', '钢铁防线', '脉冲反应', '霓虹赛马', '爆破迷城', '极地突围']
const callsigns = ['Star Drift', 'Iron Siege', 'Pulse Shift', 'Neon Derby', 'Blast City', 'Frostfall']
const categories = ['飞行收集', '合作射击', '反应对决', '体感竞速', '道具对战', '合作闯关']
const captions = [
  '穿过雷暴，抢夺星核。连收五枚触发加分。',
  '守住最后的阵地，击退空袭机群。',
  '盯紧信号，在 0.65 秒内抢下满分。',
  '摇动手机加速，踩准节奏越过十五道栏架。',
  '引爆连锁水波，抢在对手前夺走晶石。',
  '冻结守卫，滚动雪球攻下三座冰峰。',
]
const rules = [
  '左右收集星核，开盾撞击雷云可得分。',
  '左右瞄准，按住发射。保护基地的 10 点耐久。',
  '红圈时左右反按，星星不变。每轮限答一次。',
  '轻摇或点踏步加速，看到「跳」按跨栏。',
  '四向移动，放泡泡后躲开十字水波，收集晶石。',
  '上跳下穿，按住发射。碰到冰球就能推走。',
]
const order = [3, 4, 5, 0, 1, 2]
const targets = [
  [65, 125, 200],
  [42, 92, 156],
  [35, 64, 85],
  [74, 61, 53],
  [30, 65, 110],
  [15, 44, 85],
]
const goals = ['青铜', '白银', '黄金']
let records = [],
  recordOpen = false,
  picker = false,
  cursor = 0,
  soloHero = heroes[Number(localStorage.soloHero)] ? Number(localStorage.soloHero) : 1,
  recordNote = ''
try {
  records = JSON.parse(localStorage.getItem('party-records-v2') || '[]')
} catch {}
const tier = (id, value) =>
  value ? targets[id].filter((n) => (id === 3 ? value <= n : value >= n)).length : 0
const unit = (id) => (id === 3 ? ' 秒' : ' 分')
function saveRecord(s) {
  const id = s.game
  const results = s.players
    .filter((p) => !phone || p.id === me?.id)
    .map((p) => (id === 3 ? p.finish : p.score))
    .filter((v) => v > 0)
  recordNote = ''
  if (!results.length) return
  const v = (id === 3 ? Math.min : Math.max)(...results)
  const best = records[id]
  if (best && (id === 3 ? v >= best : v <= best)) return
  records[id] = v
  const unlocked = tier(id, v) > tier(id, best)
  recordNote =
    (phone ? '个人' : '本机') +
    '新纪录　' +
    v +
    unit(id) +
    (unlocked ? '　解锁' + goals[tier(id, v) - 1] : '')
  try {
    localStorage.setItem('party-records-v2', JSON.stringify(records))
  } catch {}
}
const gripTips = [
  '左右滑动 · 点按护盾',
  '左右瞄准 · 长按发射',
  '红圈反按 · 星星不变',
  '连续踏步 · 提示时跳',
  '摇杆移动 · 放下就跑',
  '上跳下穿 · 长按连发',
]
const actions = ['护盾', '发射', '星星', '跨栏', '泡泡', '发射']
function updateRoom(r) {
  room = r
  if (state) render()
}
function modeButton(s) {
  return `<button data-op="mode" class="mode">${icon(s.cup ? 'cup' : 'grid')}${s.cup ? '六项巡回赛' : '自由模式'} ${icon('swap')}</button>`
}
function resultScore(s, p) {
  if (s.game === 3) return p.finish ? p.finish.toFixed(2) + ' 秒' : Math.floor(p.meters) + ' 米'
  return p.score + ' 分'
}
function liveScore(s, p) {
  return s.game === 3 ? (p.finish ? '完赛' : Math.floor(p.meters) + 'm') : p.score + ' 分'
}
function pad(s) {
  const button = (key, inside) => `<button data-key="${key}">${inside}</button>`
  const step = s.game === 3
  const stick = !step && s.game !== 2
  return `<div class="pad ${stick ? 'analog' : 'taps'} ${s.game > 3 ? 'cross' : step ? 'stride' : ''}">
 ${button('a', (s.game === 2 ? '★' : actions[s.game]) + '<small id="cool"></small>')}
 ${s.game === 5 ? '<button class="jump" data-jump>跳跃</button>' : ''}
 <div class="directions">
 ${button('l', step ? '踏步' : icon('left'))}${button('r', step ? '踏步' : icon('right'))}
 ${s.game > 3 ? button('u', s.game === 5 ? '跳' : icon('left')) + button('d', s.game === 5 ? '下' : icon('right')) : ''}<i class="thumb"></i></div></div>`
}
const colors = [
  '#ff5049',
  '#208bff',
  '#ffb30d',
  '#9956ef',
  '#14bf81',
  '#f753ad',
  '#7342b2',
  '#344976',
  '#298169',
  '#d25b24',
]
const paths = {
  cup: 'M6 3h12v6q0 6-6 6T6 9zM6 5H2v2q0 5 5 5M18 5h4v2q0 5-5 5M12 15v5m-5 1h10',
  swap: 'M3 8h17l-4-4M21 16H4l4 4',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  users: 'M5 8a4 4 0 118 0 4 4 0 11-8 0M2 20q0-6 7-6t7 6M17 5q5 3 0 6M18 15q4 0 4 5',
  bolt: 'M14 2L4 14H11L9 22L21 9H13Z',
  x: 'M5 5L19 19M19 5L5 19',
  arrow: 'M3 12H21M14 5L21 12 14 19',
  sound: 'M4 9h4l5-5v16l-5-5H4z M17 8q4 4 0 8 M20 5q7 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6',
  full: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  scan: 'M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M3 12h18',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  check: 'M4 12l5 5L20 6',
  wifi: 'M2 8Q12 0 22 8M6 12Q12 7 18 12M10 16Q12 14 14 16M12 20h.1',
  user: 'M8 8a4 4 0 1 1 8 0a4 4 0 1 1-8 0M4 21q0-8 8-8t8 8Z',
  back: 'M10 5l-7 7 7 7M4 12h17',
  play: 'M6 3L20 12 6 21Z',
  clock: 'M12 7v6l4 2M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0',
}
function icon(k) {
  return `<svg class="icon" viewBox="0 0 24 24"><path d="${paths[k]}" stroke="currentColor" stroke-width="2" fill="${k === 'play' ? 'currentColor' : 'none'}" stroke-linejoin="round" stroke-linecap="round"/></svg>`
}
let ws,
  state,
  me,
  host,
  room,
  last = '',
  muted = localStorage.mute === 'yes',
  audio,
  notice,
  touch = {},
  motion = false
const token =
  localStorage.partyToken ||
  (localStorage.partyToken = Date.now().toString(36) + Math.random().toString(36).slice(2))
document.body.className = phone ? 'phone' : 'tv'
function showPoster(id) {
  if ($('sky').dataset.poster === String(id)) return
  $('sky').dataset.poster = id
  $('sky').innerHTML =
    `<div class="mural" style="background-image:url(./key${id}.webp)"></div><div class="dust">${Array.from({ length: 22 }, (_, i) => `<i style="left:${38 + ((i * 41) % 55)}%;top:${14 + ((i * 37) % 62)}%;animation-delay:-${i * 0.31}s"></i>`).join('')}</div>`
}
function tell(t) {
  $('toast').textContent = t
  clearTimeout(notice)
  notice = setTimeout(() => ($('toast').textContent = ''), 2400)
}
function unlock() {
  if (!window.AudioContext) return
  audio = audio || new AudioContext()
  if (audio.state === 'suspended') audio.resume()
}
function tone(f = 570, d = 0.11) {
  if (!audio || muted) return
  const a = audio.createOscillator(),
    v = audio.createGain()
  a.frequency.value = f
  a.type = 'sine'
  a.connect(v)
  v.connect(audio.destination)
  v.gain.setValueAtTime(0.09, audio.currentTime)
  v.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + d)
  a.start()
  a.stop(audio.currentTime + d)
}
// Quiet, game-specific arpeggios. Use the match clock to follow pauses.
let beat = -1
function soundtrack(s) {
  if (!audio || muted || phone || audio.state !== 'running' || s.phase !== 'play') return
  const step = Math.floor((durations[s.game] - s.time) * [3.2, 3.6, 2.5, 4, 3.8, 3.2][s.game])
  if (step === beat) return
  beat = step
  if (step % 2 === 0) {
    const kick = audio.createOscillator(),
      env = audio.createGain(),
      now = audio.currentTime
    kick.frequency.setValueAtTime(144, now)
    kick.frequency.exponentialRampToValueAtTime(46, now + 0.11)
    env.gain.setValueAtTime(step % 4 === 0 ? 0.085 : 0.048, now)
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
    kick.connect(env)
    env.connect(audio.destination)
    kick.start()
    kick.stop(now + 0.19)
  }
  const chords = [
    [0, 4, 7, 12],
    [5, 9, 12, 16],
    [9, 12, 16, 19],
    [7, 11, 14, 19],
  ]
  const chord = chords[Math.floor(step / 8) % 4],
    note = [0, 2, 1, 3, 2, 1, 3, 2][step % 8]
  const root = [220, 196, 146.83, 246.94, 174.61, 164.81][s.game]
  const voice = audio.createOscillator(),
    v = audio.createGain(),
    now = audio.currentTime
  voice.type = step % 4 === 0 ? 'triangle' : 'sine'
  voice.frequency.value = root * Math.pow(2, chord[note] / 12) * (step % 4 === 0 ? 0.5 : 1)
  v.gain.setValueAtTime(0.001, now)
  v.gain.exponentialRampToValueAtTime(0.032, now + 0.018)
  v.gain.exponentialRampToValueAtTime(0.001, now + 0.22)
  voice.connect(v)
  v.connect(audio.destination)
  voice.start()
  voice.stop(now + 0.23)
}
function send(cmd, props = {}) {
  if (ws?.readyState === 1)
    ws.send(JSON.stringify({ cmd, ...(cmd === 'start' && !phone ? { hero: soloHero } : {}), ...props }))
}
function connect() {
  ws = window.pages
    ? window.pages.socket(updateRoom)
    : new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws')
  if (phone) $('toast').textContent = '正在连接电视…'
  ws.onopen = () =>
    send('hello', {
      tv: !phone,
      hero: phone ? Number(localStorage.partyHero) : undefined,
      token: phone ? token : undefined,
      name: phone ? localStorage.partyName : undefined,
    })
  ws.onclose = (e) => {
    clearKeys()
    if (e.code === 4001) {
      $('app').innerHTML = '<div class="panel">已切换到另一标签页</div>'
      return
    }
    $('toast').textContent = '正在重新连接…'
    last = ''
    setTimeout(connect, 1000)
  }
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data)
    const old = state
    state = m.s
    me = state.players.find((p) => p.id === m.id)
    host = !phone || m.captain
    const s = state
    if (s.phase !== 'lobby' || (phone ? !me : s.players.length)) picker = false
    if (s.phase !== 'lobby') recordOpen = false
    if (s.phase === 'result' && old?.phase !== 'result') saveRecord(s)
    soundtrack(s)
    if (old?.phase !== s.phase) {
      stepReady = true
      if (s.phase === 'play') updateKeys()
      else clearKeys()
      tone(s.phase === 'play' ? 940 : 690, 0.25)
    }
    if (old?.game !== s.game) {
      tone(440 * Math.pow(2, s.game / 12), 0.095)
      setTimeout(() => tone(660 * Math.pow(2, s.game / 12), 0.115), 65)
    }
    if (old?.phase === 'play' && s.phase === 'result' && !phone) {
      ;[523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.32), 120 * (i + 1)))
    }
    if (s.phase === 'ready' && Math.ceil(old?.time) !== Math.ceil(s.time)) tone(460)
    if (s.phase === 'play' && old?.phase === 'play') {
      if (!phone) {
        const fx = s.fx[s.fx.length - 1]
        if (fx && fx.uid > (old.fx[old.fx.length - 1]?.uid ?? -1)) {
          tone(fx.n < 0 ? 164 : fx.n >= 3 ? 988 : 784, 0.13)
          if (fx.n >= 3) setTimeout(() => tone(1318, 0.13), 70)
        }
      }
      if (!phone && s.game === 3) {
        if (s.players.some((p, i) => p.jump > old.players[i]?.jump)) tone(580, 0.16)
        if (s.players.some((p, i) => p.hit > old.players[i]?.hit)) tone(110, 0.23)
        if (s.players.some((p, i) => p.boost > old.players[i]?.boost)) {
          tone(782)
          setTimeout(() => tone(1046, 0.24), 90)
        }
      }
      if (!phone && s.game === 4) {
        if (s.items.length > old.items.length) tone(390)
        if (s.splash.length > old.splash.length) {
          tone(210, 0.23)
          setTimeout(() => tone(134, 0.22), 90)
        }
        if (s.players.some((p, i) => p.score > old.players[i]?.score)) tone(1050, 0.2)
      }
      if (!phone && s.game === 5 && s.stage !== old.stage) {
        tone(523)
        setTimeout(() => tone(788, 0.24), 125)
      }
      if (!phone && s.game === 2 && s.cue !== old.cue && s.cue >= 0) tone(740)
      if (
        phone &&
        me &&
        s.game !== 3 &&
        me.score !== old.players.find((p) => p.id === me.id)?.score &&
        navigator.vibrate
      )
        navigator.vibrate(20)
    }
    render()
  }
}
const face = (id) => `<img alt="${heroes[id]}" src="${portraits[id].src}">`
const badge = (p) =>
  `<b class="badge" style="--c:${colors[p.id]}">${p.id < 6 ? face(p.hero) + '<i>' + (p.id + 1) + '</i>' : 'AI'}</b>`
function openPicker() {
  cursor = phone ? me.hero : soloHero
  picker = true
  recordOpen = false
  render()
}
function pickHero(hero) {
  if (phone) {
    localStorage.partyHero = hero
    send('hero', { hero })
  } else {
    localStorage.soloHero = soloHero = hero
  }
  picker = false
  tone(830)
  render()
}
function wardrobe(s) {
  const selected = phone ? me.hero : soloHero
  return `<div class="veil fitting"><section role="dialog" aria-label="选择英雄" class="locker">
 <div class="lockerTitle"><div><small>PLAYER ${phone ? '0' + (me.id + 1) : '01'}　 /　 HERO SELECT</small><h2>选择英雄</h2></div><button data-op="closeHeroes" aria-label="关闭">${icon('x')}</button></div>
 <div class="lineup">${heroes
   .map((name, id) => {
     const taken = s.players.find((p) => p.hero === id && p.id !== me?.id)
     return `<button data-hero="${id}" style="--accent:${portraits[id].color}" aria-label="${name}" aria-pressed="${selected === id}" ${taken ? 'disabled' : ''} class="${!phone && cursor === id ? 'focus' : ''}">${face(id)}<strong>${name}</strong>${taken ? '<em>P' + (taken.id + 1) + ' 已选</em>' : selected === id ? '<em>✓</em>' : ''}</button>`
   })
   .join('')}</div>
 <div class="lockerHint">${phone ? (localStorage.partyName ? '保留昵称 ' + me.name + '　<button data-op="resetName">使用英雄名</button>' : '点选即出战　·　头像会保存在这台手机上') : '方向键选择　 /　 OK 确认　 /　 返回取消'}</div></section></div>`
}
function cover(i) {
  return `<img src="./key${i}.webp" alt="">`
}
const brand = `<div class="brand">${mark}<span>派对星球</span></div>`
function toolsBar() {
  return `<div class="tools"><button data-op="records" aria-label="挑战纪录">${icon('cup')} 挑战纪录</button><button aria-label="声音" data-op="sound">${icon(muted ? 'mute' : 'sound')}</button><button aria-label="全屏" data-op="full">${icon('full')}</button></div>`
}
function collection() {
  return `<div class="veil"><section class="panel records"><button data-op="records" aria-label="关闭">${icon('x')}</button><h1>挑战纪录</h1><p>本机最佳成绩 · 竞速用时越短越好${state.players.length ? '' : '　<button class="toHeroes" data-op="heroes">↓ 选择英雄</button>'}</p>
 <div class="recordline"><span>项目</span><b>最佳</b>${goals.map((t) => '<b>' + t + '</b>').join('')}</div>${order.map((i) => `<button class="recordline" data-game="${i}"><span>${cover(i)}${titles[i]}</span><b>${records[i] || '—'}</b>${targets[i].map((v, n) => `<b class="${tier(i, records[i]) > n ? 'earned' : ''}">${v + unit(i)}</b>`).join('')}</button>`).join('')}
 </section></div>`
}
function lobby(s) {
  const i = s.game,
    level = tier(i, records[i])
  return `<header>${brand}<nav><button data-mode="free" class="${s.cup ? '' : 'chosen'}">${icon('grid')}自由模式</button><button data-mode="tour" class="${s.cup ? 'chosen' : ''}">${icon('cup')}巡回赛</button></nav>${toolsBar()}</header>
 <div class="hero">
 <div class="eyebrow"><i></i>${callsigns[i]}</div>
 <h1>${titles[i]}</h1>
 <div class="meta">${icon('bolt')}${categories[i]}<b></b>${icon('users')}1–6 人<b></b>${icon('clock')}${durations[i]} 秒</div>
 <p>${s.cup ? '从本项出发，连战六场，累计星数决胜。' : captions[i]}</p>
 <div class="launch"><button class="primary" data-op="start">${icon('play')}${s.cup ? '开始巡回赛' : '开始游戏'}</button><button data-op="records" class="goal">${icon('cup')}<span>${level === 3 ? '本机最佳' : goals[level] + '目标'}<strong>${(level === 3 ? records[i] : targets[i][level]) + unit(i)}</strong></span></button></div>
 </div>
 <aside><h2>${icon('scan')}扫码加入</h2>
 ${room?.qr ? `<img alt="加入游戏二维码" id="qr" src="${room.qr}">` : `<button id="qr" data-op="retry">${room ? '重新配对' : '正在配对…'}</button>`}
 <p>${room?.qr ? '手机即手柄' : room?.url || '连接同一 Wi-Fi'}</p>
 </aside>
 <div class="rail">${order.map((id, n) => `<button data-game="${id}" class="tile ${id === i ? 'active' : ''}" aria-pressed="${id === i}">${cover(id)}<em>0${n + 1}</em><strong>${titles[id]}</strong>${tier(id, records[id]) ? `<small>${icon('cup')}${goals[tier(id, records[id]) - 1]}</small>` : ''}</button>`).join('')}</div>
 <footer><div class="seats">${icon('users')} 已加入 <strong>${s.players.length} / 6</strong>${Array.from({ length: 6 }, (_, id) => (s.players.find((p) => p.id === id) ? badge(s.players.find((p) => p.id === id)) : '<b class="empty">+</b>')).join('')}${s.players.length ? '' : `<button class="solo" data-op="heroes">${face(soloHero)}${heroes[soloHero]} · 换英雄</button>`}</div>
 <div class="legend"><kbd>←</kbd><kbd>→</kbd> 选择游戏 <kbd>↑</kbd> 切换模式 <kbd>↓</kbd> 纪录${s.players.length ? '' : ' / 选角'} <kbd>OK</kbd> 开始</div></footer>${recordOpen ? collection() : ''}`
}
function paused(s) {
  const tips = [
    '宝石 5 分。每连续接到 5 个道具，额外加 4 分。',
    '重型机需要打中三次。分区防守，不要放过边角。',
    '指令出现后再按，抢在 0.65 秒以内答对多得 1 分。',
    '每 10 步触发冲刺。在跳跃最高点越栏，获得更长的冲刺时间。',
    '水花会引爆其他泡泡。最后 30 秒引爆加快。最后 15 秒宝石双倍。',
    '看准朝向推雪球，连击会加分。第三关注意避开有瞄准线的攻击。',
  ]
  return `<div class="panel break"><h1>游戏暂停</h1><h2>${titles[s.game]}</h2><p>${rules[s.game]}</p><p>${tips[s.game]}</p>
 ${host ? '<div class="buttons"><button data-op="quit">退出本局</button><button class="primary" data-op="pause">继续游戏</button></div>' : '<p>等待队长继续</p>'}</div>`
}
function match(s) {
  return `<div class="board"><div class="top"><button data-op="pause">Ⅱ　暂停</button><h2>${s.tour ? '第 ' + (s.tour.index + 1) + ' / 6 站　' : ''}${titles[s.game]}</h2><strong>${icon('clock')}<span id="clock"></span></strong></div>
 <div class="scores">${[...s.players, ...(s.opponents || [])].map((p) => `<div>${badge(p)} <small>${p.name}</small><span id="score${p.id}"></span></div>`).join('')}</div>
 <canvas id="arena" width="1400" height="700"></canvas>
 <div class="help">${[1, 5].includes(s.game) ? '<b id="life"></b>　' : ''}${rules[s.game]} ${s.players[0]?.tv ? (s.game > 3 ? '　方向键 + OK ' : s.game === 3 ? '　← → 踏步　OK ' : '　← →　OK / 空格 ') + actions[s.game] : ''}</div>
 ${s.phase === 'ready' ? `<div class="shade"><div class="eyebrow">${callsigns[s.game]}</div><h1>${titles[s.game]}</h1><h2>${rules[s.game]}</h2><strong id="countdown"></strong></div>` : ''}</div>`
}
function route(tour) {
  return `<div class="route">${tour.order.map((id, i) => `<div class="${i <= tour.index ? 'passed' : ''}">${cover(id)}<b>${i <= tour.index ? '✓' : i + 1}</b></div>`).join('')}</div>`
}
function results(s) {
  const end = s.tour?.index === 5
  const metric = (p) => (end ? p.stars : p.score)
  const rank = [...s.players, ...(end ? [] : s.opponents || [])].sort((a, b) => metric(b) - metric(a))
  let title =
    s.game === 1
      ? s.life
        ? '防线稳固'
        : '防线失守'
      : s.game === 5
        ? s.won
          ? '突围成功'
          : '再战雪山'
        : s.game === 3
          ? rank[0].id >= 6
            ? '再追一次！'
            : '赛马成绩'
          : '本局排行榜'
  if (s.tour)
    title = end
      ? rank.filter((p) => p.stars === rank[0].stars).length > 1
        ? '巡回赛 · 并列第一'
        : '巡回赛冠军 · ' + rank[0].name
      : '第 ' + (s.tour.index + 1) + ' 站成绩'
  const next = s.tour && !end ? '下站 · ' + titles[s.tour.order[s.tour.index + 1]] : '再来一局'
  const confetti = Array.from(
    { length: 42 },
    (_, i) =>
      `<i style="left:${(i * 37) % 100}%;background:${colors[i % 6]};animation-delay:-${((i * 23) % 53) / 10}s"></i>`,
  ).join('')
  return `<div class="confetti">${confetti}</div><div class="panel results"><h1>${icon('cup')}${title}</h1>${recordNote ? `<p class="best">${recordNote}</p>` : ''}${s.tour ? route(s.tour) : ''}${rank.map((p) => `<div class="row ${metric(rank[0]) === metric(p) ? 'winner' : ''}"><span>${rank.findIndex((a) => metric(a) === metric(p)) + 1}</span>${badge(p)}${p.name}${!p.online ? '（离线）' : ''}<strong>${resultScore(s, p)} ${s.tour && p.id < 6 ? `　+${p.award}　★ ${p.stars}` : ''}</strong></div>`).join('')}
 ${host ? '<div class="buttons"><button data-op="lobby">回大厅</button><button class="primary" data-op="start">' + next + '</button></div>' : '<p>等待队长开局</p>'}</div>`
}
function controller(s) {
  if (!me) return '<div class="panel"><h2>等待空位</h2><p>大厅有空位时会自动加入</p></div>'
  const name =
    s.phase === 'lobby' ? `<button data-op="rename">${me.name} <small>改名</small></button>` : me.name
  const head = `<div class="identity">${s.phase === 'lobby' ? `<button class="swap" data-op="heroes">${badge(me)}换英雄</button>` : badge(me)}${name} ${host ? '<small>队长</small>' : ''}<span id="points"></span></div>`
  if (s.phase === 'lobby')
    return `<div class="remote">${head}<div class="preview">${cover(s.game)}</div><h2>${titles[s.game]}</h2><p>${rules[s.game]}</p>
 ${host ? '<div class="launch"><button data-op="prev">' + icon('left') + '</button><button data-op="start" class="primary">开始游戏</button><button data-op="next">' + icon('right') + '</button></div>' : '<p>已加入，等待队长开始</p>'}
 <div class="options">${host ? modeButton(s) : s.cup ? '巡回赛' : ''}${motionButton()}</div>`
  return `<div class="remote playing">${head}<h2>${titles[s.game]} <span id="clock"></span></h2><p class="how">${rules[s.game]}</p><p class="gripTip">${gripTips[s.game]}</p>
 ${pad(s)}
 <div class="options">${motionButton()}${host ? '<button data-op="pause">暂停</button>' : ''}</div></div>`
}
function motionButton() {
  const label = motion ? '关闭体感' : isSecureContext ? '启用体感' : '体感说明'
  return '<button data-op="motion">' + label + '</button>'
}
function setText(id, t) {
  if ($(id) && $(id).textContent !== String(t)) $(id).textContent = t
}
function render() {
  const s = state
  showPoster(s.game)
  document.body.dataset.phase = s.phase
  const key = [
    recordOpen,
    picker,
    soloHero,
    cursor,
    phone && me && s.phase === 'ready' ? 'play' : s.phase,
    s.game,
    s.cup,
    s.tour?.index,
    host,
    me?.id,
    muted,
    motion,
    room?.url,
    ...s.players.map((p) => p.id + '-' + p.online + '-' + p.hero + '-' + p.name),
  ].join('/')
  if (key !== last) {
    if (phone && s.phase === 'play' && Object.keys(touch).length) clearKeys()
    if (!last) $('toast').textContent = ''
    last = key
    $('app').innerHTML =
      s.phase === 'pause' && (!phone || me)
        ? paused(s)
        : s.phase === 'result' && (!phone || me)
          ? results(s)
          : phone
            ? controller(s)
            : s.phase === 'lobby'
              ? lobby(s)
              : match(s)
    if (picker) $('app').insertAdjacentHTML('beforeend', wardrobe(s))
  }
  if (s.phase === 'play' || s.phase === 'ready') {
    if (s.game === 3 && phone && me) {
      const jump =
        !me.finish && !me.cd && !me.hit && (s.hurdles[me.hurdle] - me.meters) / me.speed < 0.93
      document.querySelector('.pad')?.classList.toggle('jumpNow', !!jump)
      if (jump && !jumpHint && navigator.vibrate) navigator.vibrate([35, 45, 35])
      jumpHint = jump
    }
    $('clock')?.parentElement.classList.toggle('urgent', s.phase === 'play' && s.time <= 8)
    setText('clock', Math.ceil(s.time) + 's')
    setText('countdown', Math.ceil(s.time))
    if (phone && me) {
      setText('points', liveScore(s, me))
      setText(
        'cool',
        s.phase === 'ready'
          ? Math.ceil(s.time)
          : s.game === 3
            ? me.finish
              ? '已完赛'
              : me.hit
                ? '绊倒'
                : me.cd
                  ? '准备落地'
                  : (s.hurdles[me.hurdle] - me.meters) / me.speed < 0.93
                    ? '现在跳！'
                    : me.chain + ' 连步'
            : s.game === 4
              ? '范围 ' + me.reach + ' · 上限 ' + me.capacity
              : s.game === 5
                ? '可长按'
                : s.game === 0
                  ? me.shield
                    ? '保护中'
                    : me.cd
                      ? me.cd.toFixed(1) + 's'
                      : '可用'
                  : s.game === 1
                    ? '可长按'
                    : me.answer
                      ? me.answer > 0
                        ? '答对啦'
                        : '答错啦'
                      : '',
      )
    } else if (!phone) {
      ;[...s.players, ...(s.opponents || [])].forEach((p) =>
        setText('score' + p.id, p.online ? liveScore(s, p) : '离线'),
      )
      setText('life', '♥ ' + s.life)
    }
  }
}

let stickPointer = null
function centerStick() {
  stickPointer = null
  document.querySelector('.thumb')?.removeAttribute('style')
}
function steer(e) {
  const stick = document.querySelector('.analog .directions')
  if (!stick) return
  const b = stick.getBoundingClientRect()
  const x = e.clientX - b.left - b.width / 2
  const y = state.game > 3 ? e.clientY - b.top - b.height / 2 : 0
  const distance = Math.hypot(x, y)
  const scale = Math.min(1, (b.width * 0.235) / (distance || 1))
  stick.querySelector('.thumb').style.transform = 'translate(' + x * scale + 'px,' + y * scale + 'px)'
  const dir =
    distance < b.width * 0.095 ? '' : Math.abs(x) > Math.abs(y) ? (x < 0 ? 'l' : 'r') : y < 0 ? 'u' : 'd'
  if (touch[e.pointerId] !== dir) {
    touch[e.pointerId] = dir
    updateKeys()
  }
}
window.addEventListener('orientationchange', () => clearKeys())
function clearKeys() {
  centerStick()
  touch = {}
  tilt = ''
  level = undefined
  updateKeys()
}
function updateKeys() {
  const keys = Object.values(touch)
  if (tilt && stickPointer === null && !keys.includes('r') && !keys.includes('l')) keys.push(tilt)
  document
    .querySelectorAll('[data-key]')
    .forEach((b) => b.classList.toggle('down', keys.includes(b.dataset.key)))
  send('key', {
    dir: Number(keys.includes('r')) - Number(keys.includes('l')),
    action: keys.includes('a'),
    dy: Number(keys.includes('d')) - Number(keys.includes('u')),
  })
}
window.addEventListener('blur', clearKeys)
document.onpointerdown = (e) => {
  unlock()
  const stick = e.target.closest('.analog .directions')
  if (stick && matchMedia('(orientation:landscape)').matches) {
    e.preventDefault()
    if (stickPointer !== null) return
    stickPointer = e.pointerId
    stick.setPointerCapture(e.pointerId)
    steer(e)
    return
  }
  const key = e.target.closest('[data-key],[data-jump]')
  if (!key) return
  e.preventDefault()
  key.setPointerCapture(e.pointerId)
  touch[e.pointerId] = key.dataset.key || 'u'
  updateKeys()
}
document.onpointermove = (e) => {
  if (stickPointer === e.pointerId) return steer(e)
  if (e.target.closest('[data-jump]')) return
  const held = touch[e.pointerId]
  if (!held || held === 'a' || state.game < 4) return
  const key = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-key]')?.dataset.key
  if (key && key !== 'a' && key !== held) {
    touch[e.pointerId] = key
    updateKeys()
  }
}
document.onpointerup = document.onpointercancel = (e) => {
  if (stickPointer === e.pointerId) centerStick()
  if (e.pointerId in touch) {
    delete touch[e.pointerId]
    updateKeys()
  }
}
function choose(delta) {
  send('select', { game: (state.game + delta + 6) % 6 })
}
document.onclick = (e) => {
  const b = e.target.closest('button')
  if (!b) return
  if (b.dataset.hero !== undefined) return pickHero(+b.dataset.hero)
  if (b.dataset.op === 'heroes') return openPicker()
  if (b.dataset.op === 'closeHeroes') {
    picker = false
    render()
    return
  }
  if (b.dataset.op === 'resetName') {
    localStorage.removeItem('partyName')
    send('rename', { name: '' })
    last = ''
    render()
    return
  }
  if (b.dataset.mode) {
    if ((b.dataset.mode === 'tour') !== !!state.cup) send('mode')
    return
  }
  if (b.dataset.op === 'records') {
    recordOpen = !recordOpen
    render()
    return
  }
  if (b.dataset.game !== undefined) recordOpen = false
  if (b.dataset.game !== undefined) return send('select', { game: +b.dataset.game })
  switch (b.dataset.op) {
    case 'rename': {
      const name = prompt('输入 1 至 6 个汉字、字母或数字', me.name)?.trim()
      if (!name) break
      if (!/^[a-zA-Z0-9\u3400-\u9fff]{1,6}$/.test(name)) return tell('请使用 1 至 6 个汉字、字母或数字')
      localStorage.partyName = name
      send('rename', { name })
      break
    }
    case 'mode':
      send('mode')
      break
    case 'retry':
      window.pages?.hostLink(updateRoom)
      break
    case 'full':
      if (document.fullscreenElement) document.exitFullscreen()
      else document.documentElement.requestFullscreen?.().catch(() => tell('浏览器不支持全屏'))
      break
    case 'sound':
      muted = !muted
      localStorage.mute = muted ? 'yes' : 'no'
      tone()
      render()
      break
    case 'motion':
      toggleMotion()
      break
    case 'quit':
      if (confirm('全员退出本局，回到大厅？')) send('lobby')
      break
    case 'prev':
      choose(-1)
      break
    case 'next':
      choose(1)
      break
    case 'pause':
    case 'start':
    case 'lobby':
      send(b.dataset.op)
      break
  }
}
let jumpHint = false,
  stepReady = true,
  lastShake = 0,
  lastAccel,
  tilt = '',
  level,
  filterX = 0
async function toggleMotion() {
  if (motion) {
    motion = false
    clearTimeout(notice)
    $('toast').textContent = ''
    clearKeys()
    window.removeEventListener('devicemotion', shake)
    render()
    return
  }
  if (!isSecureContext || !window.DeviceMotionEvent)
    return tell('体感需要 HTTPS 和运动传感器，请使用触控键')
  try {
    if (
      DeviceMotionEvent.requestPermission &&
      (await DeviceMotionEvent.requestPermission()) !== 'granted'
    )
      return tell('未获得体感权限')
    motion = true
    lastAccel = null
    level = undefined
    window.addEventListener('devicemotion', shake)
    render()
    tell(
      state.game === 3 ? '握紧手机，轻摇踏步，点跨栏跳跃' : '左右倾斜移动，轻摇触发大按钮。请握紧手机',
    )
    setTimeout(() => {
      if (motion && !lastAccel) {
        toggleMotion()
        tell('没有收到传感器数据，请使用触控键')
      }
    }, 3000)
  } catch {
    tell('无法开启体感，请使用触控键')
  }
}
function shake(e) {
  const a = e.accelerationIncludingGravity
  if (!a || !motion || a.x == null || document.hidden) return
  const v = [a.x, a.y, a.z],
    prev = lastAccel
  lastAccel = v
  if (!prev || state.phase !== 'play') return
  if (state.game === 3) {
    const magnitude = Math.hypot(...v)
    if (magnitude < 11.2) stepReady = true
    if (magnitude > 13 && stepReady && Date.now() - lastShake > 175) {
      stepReady = false
      lastShake = Date.now()
      send('key', { step: true, action: Object.values(touch).includes('a') })
    }
    return
  }
  if (Date.now() - lastShake < 550) return
  if (Math.hypot(...v.map((n, i) => n - prev[i])) > 14) {
    lastShake = Date.now()
    touch.shake = 'a'
    updateKeys()
    setTimeout(() => {
      delete touch.shake
      updateKeys()
    }, 130)
    return
  }
  if ([2, 4].includes(state.game)) return
  const angle = ((screen.orientation?.angle || window.orientation || 0) * Math.PI) / 180
  const horizontal = a.x * Math.cos(angle) - a.y * Math.sin(angle)
  // Android and iOS report gravity with opposite signs.
  if (level === undefined) {
    level = { x: horizontal, sign: a.z >= 0 ? -1 : 1, angle }
    filterX = 0
  }
  if (angle !== level.angle) {
    clearKeys()
    return
  }
  filterX = 0.8 * filterX + 0.2 * (horizontal - level.x) * level.sign
  const next = Math.abs(filterX) < 1 ? '' : filterX > 1.8 ? 'r' : filterX < -1.8 ? 'l' : tilt
  if (next !== tilt) {
    tilt = next
    updateKeys()
  }
}
const keys = {
  ArrowUp: 'u',
  ArrowDown: 'd',
  ArrowLeft: 'l',
  ArrowRight: 'r',
  Enter: 'a',
  ' ': 'a',
  Select: 'a',
  Accept: 'a',
}
function remoteKey(e) {
  return e.key && e.key !== 'Unidentified'
    ? e.key
    : { 13: 'Enter', 23: 'Enter', 37: 'ArrowLeft', 39: 'ArrowRight' }[e.keyCode]
}
document.onkeydown = (e) => {
  if (!state || phone) return
  unlock()
  if (picker) {
    e.preventDefault()
    const key = keys[remoteKey(e)]
    if (key === 'a') {
      if (!e.repeat) pickHero(cursor)
      return
    }
    if (['Escape', 'Backspace', 'BrowserBack'].includes(e.key)) picker = false
    cursor = (cursor + 12 + ({ l: -1, r: 1, u: -6, d: 6 }[key] || 0)) % 12
    render()
    return
  }
  if (recordOpen && !state.players.length && keys[remoteKey(e)] === 'd' && !e.repeat) {
    e.preventDefault()
    return openPicker()
  }
  if (recordOpen || e.key?.toLowerCase() === 'r') {
    e.preventDefault()
    if (!e.repeat && state.phase === 'lobby') {
      recordOpen = !recordOpen
      render()
    }
    return
  }
  if (['Escape', 'Backspace', 'BrowserBack'].includes(e.key)) {
    e.preventDefault()
    send('lobby')
    return
  }
  if (
    e.key === 'p' ||
    e.key === 'MediaPlayPause' ||
    (keys[remoteKey(e)] === 'a' &&
      (state.phase === 'pause' || (state.phase === 'play' && !state.players[0]?.tv)))
  ) {
    e.preventDefault()
    if (!e.repeat) send('pause')
    return
  }
  const key = keys[remoteKey(e)]
  if (!key) return
  e.preventDefault()
  if (e.repeat) return
  if (state.phase === 'lobby' || state.phase === 'result') {
    if (key === 'd' && state.phase === 'lobby') {
      recordOpen = true
      render()
    } else if (key === 'u') send('mode')
    else if (key === 'a') send('start')
    else if (state.phase === 'result') send('lobby')
    else choose(key === 'l' ? -1 : 1)
  } else {
    touch[remoteKey(e)] = key
    updateKeys()
  }
}
document.onkeyup = (e) => {
  if (touch[remoteKey(e)]) {
    delete touch[remoteKey(e)]
    updateKeys()
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearKeys()
  else keepAwake()
})
async function keepAwake() {
  if (!navigator.wakeLock || document.hidden) return
  try {
    await navigator.wakeLock.request('screen')
  } catch {}
}
keepAwake()
window.addEventListener('pagehide', clearKeys)
if (!phone && !window.pages)
  fetch('/room')
    .then((r) => r.json())
    .then((r) => {
      room = r
      if (state) render()
    })
    .catch(() => tell('二维码加载失败，请刷新'))
connect()
