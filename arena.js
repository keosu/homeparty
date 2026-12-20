// The simulation uses a fixed 1000 x 500 world, independent of the TV resolution.
if (!phone) {
  const sprites = {}
  function sprite(name, body, size = 120) {
    const im = new Image()
    im.src =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        svg(body, [-size / 2, -size / 2, size, size].join(' ')).replace(
          '<svg ',
          `<svg width="${size * 2}" height="${size * 2}" `,
        ),
      )
    im.onload = () => {
      const tile = document.createElement('canvas')
      tile.width = tile.height = Math.min(size * 2, 440)
      tile.getContext('2d').drawImage(im, 0, 0, tile.width, tile.height)
      sprites[name] = tile
    }
    sprites[name] = im
  }
  const scenes = Array.from({ length: 6 }, (_, i) => {
    const img = new Image()
    img.src = './scene' + i + '.webp'
    return img
  })
  sprite('player2', pilot('#943ffd', false), 330)
  colors.slice(0, 6).forEach((c, i) => {
    sprite('jet' + i, ship(c), 330)
    sprite('tank' + i, turret(c), 330)
    sprite('pilot' + i, pilot(c, false), 330)
  })
  Object.entries({ star, gem, storm, blob, boss, glint }).forEach(([k, body]) => sprite(k, body))
  let ctx, t
  function draw(name, x, y, w, a = 0) {
    const img = sprites[name]
    if (!img.width) return
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(a)
    ctx.drawImage(img, -w / 2, -w / 2, w, w)
    ctx.restore()
  }
  function oval(x, y, w, h, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  function label(text, x, y, size, fill = '#fff', outline = '#153461') {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '900 ' + size + 'px Party, Arial, sans-serif'
    ctx.lineJoin = 'round'
    ctx.lineWidth = size * 0.17
    ctx.strokeStyle = outline
    if (outline) ctx.strokeText(text, x, y)
    ctx.fillStyle = fill
    ctx.fillText(text, x, y)
  }
  function scene(i, opacity = 0.45) {
    const img = scenes[i]
    rect(0, 0, 1000, 500, '#080922')
    if (img.naturalWidth) ctx.drawImage(img, 0, 0, 1000, 500)
    rect(0, 0, 1000, 500, 'rgba(5,6,24,' + opacity + ')')
  }
  function backdrop(i) {
    scene(i, i === 2 ? 0.49 : 0.63)
    if (i === 0) {
      for (let k = 0; k < 72; k++) {
        const x = (k * 149) % 1000,
          y = (k * 451 + t * (91 + k * 2)) % 525
        rect(x, y, 1.6, 4 + (k % 14), '#bbffff84')
      }
    }
    if (i === 1) {
      for (let j = 0; j < 20; j++) {
        rect(j * 50, 462, 48, 38, '#17182b')
        rect(j * 50, 462, 48, 4, '#fd9e41')
        rect(j * 50 + 6, 472, 36, 2, '#9a5286')
      }
    }
  }
  function prompt(s) {
    const i = s.cue
    draw('player2', 336, 208 + Math.sin(t * 3) * 9, 232, -0.16)
    ctx.lineWidth = 14
    ctx.lineCap = 'round'
    ctx.strokeStyle = s.reverse ? '#ff467c' : '#ffce22'
    ctx.beginPath()
    ctx.arc(575, 184, 113, -Math.PI / 2, Math.PI * 2 * s.remaining - Math.PI / 2)
    ctx.stroke()
    oval(575, 184, 101, 101, ['#28a4ff', '#28a4ff', '#ffbf0e'][i] || '#7165c3')
    if (i < 0) label('?', 575, 182, 120)
    else if (i === 2) draw('star', 575, 184, 270, t * 0.6)
    else {
      ctx.save()
      ctx.translate(575, 184)
      ctx.scale(i ? 1 : -1, 1)
      ctx.beginPath()
      ctx.moveTo(-58, 0)
      ctx.lineTo(51, 0)
      ctx.moveTo(6, -49)
      ctx.lineTo(55, 0)
      ctx.lineTo(6, 49)
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 26
      ctx.lineJoin = 'round'
      ctx.stroke()
      ctx.restore()
    }
    label(
      s.reverse ? '反向！左右互换' : i < 0 ? '准备…' : ['向左', '向右', '星星'][i],
      575,
      329,
      32,
      s.reverse ? '#ff729c' : 'white',
    )
    label('第 ' + Math.max(1, s.round + 1) + ' / 30 题', 500, 32, 22)
  }
  const palette = colors
  const loaded = new Set()
  function loadEvent(id) {
    if (loaded.has(id)) return
    loaded.add(id)
    if (id === 3) {
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 8; j++) sprite('pony' + i + j, pony(palette[i], (j * Math.PI) / 4), 374)
    } else
      for (let i = 0; i < palette.length; i++) sprite('pet' + id + i, pilot(palette[i], id === 5), 326)
    if (id === 4) sprite('bubble', bubble)
  }
  function wash(a, b) {
    const g = ctx.createLinearGradient(0, 0, 0, 500)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    rect(0, 0, 1000, 500, g)
  }
  const faces = portraits.map(({ src }) => {
    const im = new Image()
    im.src = src
    return im
  })
  function pin(p, x, y, r = 12) {
    oval(x, y, r + 2, r + 2, 'white')
    oval(x, y, r, r, palette[p.id])
    const portrait = faces[p.hero]
    if (portrait?.naturalWidth) {
      ctx.save()
      ctx.beginPath()
      ctx.arc(x, y, r - 1, 0, Math.PI * 2)
      ctx.clip()
      ctx.drawImage(portrait, x - r, y - r, r * 2, r * 2)
      ctx.restore()
      x += r * 0.91
      y += r * 0.65
      oval(x, y, r * 0.63, r * 0.63, palette[p.id])
    }
    label(p.id < 6 ? p.id + 1 : 'AI', x, y, r * 1.12, 'white', '')
  }
  function path(points, color) {
    ctx.beginPath()
    points.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  }
  function derby(s) {
    const racers = [...s.players, ...s.opponents],
      h = 368 / racers.length
    const front = Math.max(...racers.map((p) => p.meters))
    scene(3, 0.24)
    if (scenes[3].naturalWidth) {
      ctx.drawImage(scenes[3], 0, 275, 1400, 289, 0, 0, 1000, 120)
      rect(0, 0, 1000, 120, '#0909284a')
    }
    for (let j = 0; j < 44; j++) {
      const x = 1080 - ((j * 29 + front * 1.4) % 1276)
      const y = 60 + Math.sin(173 * j) * 22
      rect(x, y, 26, 115 - y, '#13132ecc')
      rect(x + 1, y + 4, 2, 37, j % 3 ? '#ff62c566' : '#46edffbc')
      for (let k = 0; k < 6; k++) rect(x + 7, y + 3 + k * 8, 9 + (k % 3) * 3, 2, '#ff95cd7a')
    }
    for (let j = 0; j < 26; j++) {
      const x = 1080 - ((j * 51 + front * 6) % 1326)
      rect(x, 84, 3, 48, '#111530')
      rect(x - 14, 79, 32, 9, '#131734')
      rect(x - 12, 81, 28, 4, '#8cffff')
      for (let k = 0; k < 6; k++) rect(x - 12 + 5 * k, 81, 2, 4, 'white')
    }
    rect(0, 113, 1000, 20, '#14142d')
    rect(0, 108, 1000, 4, '#ff46a1')
    rect(0, 111, 1000, 2, '#ffe9fc')
    for (let j = 0; j < 20; j++) {
      const x = 1060 - ((j * 77 + front * 10) % 1540)
      for (let k = 0; k < 4; k++)
        path(
          [
            [x + k * 10, 116],
            [x + k * 10 + 6, 116],
            [x + k * 10 + 11, 128],
            [x + k * 10 + 5, 128],
          ],
          '#ccfa4b',
        )
    }
    // Keep runners together in one camera while preserving a readable jump window.
    const back = Math.min(...racers.filter((p) => p.online).map((p) => p.meters), front)
    const scale = Math.min(14, 655 / (front - back + 12))
    const start = Math.max(0, back - 4)
    const screen = (m) => 136 + (m - start) * scale
    const lead = racers.slice().sort((a, b) => b.score - a.score)[0]
    label('NEON   /   ' + s.distance + ' M', 131, 29, 23)
    label(
      front >= s.distance - 60
        ? '最后冲刺！'
        : '领先  ' + (lead.id < 6 ? lead.id + 1 + ' 号' : lead.name),
      853,
      31,
      22,
      '#ffed64',
    )
    rect(297, 23, 405, 10, '#28637c')
    rect(297, 23, (405 * front) / s.distance, 10, '#ffce26')
    for (const h of s.hurdles) rect(297 + (405 * h) / s.distance, 19, 2, 18, '#ffed98')
    for (const p of racers) oval(297 + (405 * p.meters) / s.distance, 28, 8, 8, palette[p.id])
    racers.forEach((p, j) => {
      const y = 132 + j * h,
        base = y + h * 0.8,
        x = screen(p.meters),
        w = Math.min(h * 1.22, 178)
      const track = ctx.createLinearGradient(0, y, 0, y + h)
      track.addColorStop(0, '#2b2a50')
      track.addColorStop(0.58, '#121329')
      track.addColorStop(1, '#30315b')
      rect(0, y, 1000, h, track)
      const reflection = ctx.createLinearGradient(0, 0, 1000, 0)
      reflection.addColorStop(0, '#fc4cac12')
      reflection.addColorStop(0.6, '#ad67cd22')
      reflection.addColorStop(0.94, '#00acfc11')
      rect(0, y, 1000, h, reflection)
      rect(0, y + 4, 1000, 2, '#201740')
      for (let z = 0; z < 12; z++) {
        const u = z * 119 - ((start * scale) % 119)
        path(
          [
            [u, y],
            [u + 1, y],
            [u + 1 + (u - 500) * 0.1, y + h],
            [u + (u - 500) * 0.1, y + h],
          ],
          '#bacfff22',
        )
      }
      rect(0, y, 1000, 3, '#836cbe')
      for (let k = 0; k < 18; k++) {
        const u = k * 74 - ((start * scale + j * 13) % 74)
        rect(u, base + 4, 36, 3, '#96b8fe7e')
        rect(u + 25, y + 12, 19, 3, '#78baf549')
      }
      const end = screen(s.distance)
      for (let k = 0; k < 6; k++)
        for (let a = 0; a < 2; a++)
          rect(
            end + (a * h) / 6,
            y + (k * h) / 6,
            h / 6 + 0.5,
            h / 6 + 0.5,
            (a + k) % 2 ? 'white' : '#38354d',
          )
      for (const m of s.hurdles) {
        const u = screen(m)
        if (u < 0 || u > 1020) continue
        const z = Math.min(h * 0.38, 41)
        rect(u - 5, base - z, 10, z, '#6978a8')
        rect(u - 10, base - 3, 20, 6, '#6978a8')
        rect(u - 4, base - z, 8, z, '#ff526c')
        rect(u - 30, base - 6, 60, 6, '#ff3c7670')
        rect(u - 16, base - z, 33, 12, '#fff')
        for (let i = 0; i < 3; i++) rect(u - 15 + i * 12, base - z, 6, 12, '#ef3935')
      }
      if (!p.online) return
      const cycle = p.meters * 0.22
      const jump = Math.sin((p.jump / 1.05) * Math.PI)
      const py = base - w * 0.225 - Math.abs(Math.sin(cycle * Math.PI)) * 5 - jump * w * 0.43
      oval(x, base, w * 0.37, w * 0.064, '#07051acc')
      for (let k = 0; k < 6; k++) {
        const age = (t * 2 + k * 0.17) % 1
        if (!p.finish)
          oval(
            x - w * 0.27 - age * 62,
            base - 12 * age - (k % 3) * 3,
            8 * age + 2,
            4 * age + 1,
            p.boost ? '#fff95a' : palette[p.id] + '95',
          )
      }
      if (p.boost) {
        const trail = ctx.createLinearGradient(x - 194, 0, x, 0)
        trail.addColorStop(0, 'transparent')
        trail.addColorStop(1, palette[p.id] + 'd8')
        rect(x - 194, py - 10, 180, 24, trail)
      }
      if (p.boost)
        for (let k = 0; k < 3; k++) rect(x - w * 0.57 - 18 * (k % 2), py + 12 * k, 45, 4, '#fff7ab')
      draw(
        'pony' + p.id + (p.jump ? 2 : Math.floor(cycle * 8) % 8),
        x,
        py,
        w,
        p.hit ? 0.32 : -jump * 0.23,
      )
      pin(p, x - w * 0.45, py - 9, 13)
      const gap = (s.hurdles[p.hurdle] - p.meters) / p.speed
      if (gap > 0 && gap < 0.93 && !p.jump) {
        const px = screen(s.hurdles[p.hurdle])
        const top = base - Math.min(h * 0.38, 41) - 18
        path(
          [
            [px - 12, top - 10],
            [px + 12, top - 10],
            [px, top + 3],
          ],
          '#deff43',
        )
      }
      const tag = p.finish
        ? p.finish.toFixed(2) + ' 秒'
        : p.hit
          ? '绊倒！'
          : !p.jump && gap < 0.93
            ? '跳！'
            : p.boost
              ? p.perfect > 0
                ? '完美跨栏'
                : '冲刺！'
              : p.chain >= 3
                ? p.chain + ' 连步'
                : ''
      if (tag) label(tag, x + w * 0.64, py - 8, 19, p.hit ? '#ffa7ab' : '#fffc83')
      rect(0, y + 2, 65, h - 2, '#101022e6')
      label(Math.floor(p.meters) + 'm', 32, y + h / 2 - 6, 16)
      for (let k = 0; k < 10; k++)
        rect(9 + 5 * k, y + h / 2 + 10, 3, 6, p.boost || k < p.chain % 10 ? '#dcff45' : '#67698b')
    })
  }
  function reef(s) {
    scene(4)
    const xy = (i) => [60 + (i % 17) * 55, 30 + Math.floor(i / 17) * 55]
    for (let i = 0; i < 153; i++) {
      const [x, y] = xy(i),
        ty = s.grid[i]
      rect(x - 27.5, y - 27.5, 55, 55, i % 2 ? '#151d39' : '#19274b')
      if (ty === '#' || ty === 'B') {
        const crate = ty === 'B'
        const edge = crate ? '#963c38' : '#111732'
        rect(x - 26, y - 25, 52, 52, edge)
        rect(x - 24, y - 25, 48, 44, crate ? '#fa7840' : '#265578')
        rect(x - 22, y - 25, 44, 6, crate ? '#ffcd7a' : '#5eedf5')
        if (crate) {
          rect(x - 18, y - 13, 36, 25, '#813033')
          path(
            [
              [x - 22, y + 10],
              [x + 15, y - 17],
              [x + 22, y - 11],
              [x - 15, y + 16],
            ],
            '#ffc755',
          )
          for (const dx of [-18, 18]) oval(x + dx, y - 18, 2, 2, edge)
        } else {
          draw('glint', x - 11, y - 12, 46)
          oval(x + 8, y + 6, 8, 5, '#152943')
        }
      } else if (ty === 'G') draw('gem', x, y + Math.sin(t * 4 + i) * 3, 65)
      else if (ty !== '.') {
        oval(x, y, 21, 21, '#ffb622')
        oval(x, y - 3, 18, 18, '#fff5a1')
        label({ S: '速', C: '+1', R: '远' }[ty], x, y, 20, '#fff', '#b55b08')
      }
    }
    for (const b of s.items) {
      if (b.fuse < 0.78) {
        for (const d of [1, -1, 17, -17]) {
          for (let j = 1; j <= b.r; j++) {
            const i = b.tile + d * j
            if (s.grid[i] === '#') break
            const [x, y] = xy(i)
            ctx.globalAlpha = 0.26 + 0.13 * Math.sin(t * 21)
            rect(x - 25, y - 25, 50, 50, '#ff2525')
            ctx.globalAlpha = 1
            if (s.grid[i] === 'B') break
          }
        }
      }
      const [x, y] = xy(b.tile)
      const r = 22 + Math.sin(10 * t) * 2
      oval(x, y, r, r, b.fuse < 0.6 ? '#ff4747' : palette[b.id])
      draw('bubble', x, y, r * 2.42)
      label(Math.ceil(b.fuse), x, y, 21)
    }
    for (const b of s.splash) {
      const [x, y] = xy(b.tile)
      ctx.globalAlpha = Math.min(1, b.t * 5)
      oval(x, y, 36, 36, '#02baffbf')
      draw('bubble', x, y, 68)
      for (let k = 0; k < 5; k++)
        oval(x + Math.sin(k * 5) * 31, y + Math.cos(k * 5) * 32 - 22 + 45 * b.t, 6, 6, 'white')
      ctx.globalAlpha = 1
    }
    const occupied = {}
    for (const p of [...s.opponents, ...s.players]) {
      if (!p.online) continue
      const [u, v] = xy(p.from),
        [a, b] = xy(p.tile),
        f = p.walk ? p.walk / p.duration : 0
      const x = a + (u - a) * f + (occupied[p.tile] ? 14 : 0),
        y = b + (v - b) * f
      occupied[p.tile] = true
      oval(x, y + 17, 21, 7, '#125d6266')
      if (p.shield) oval(x, y, 27, 27, '#ffffffaa')
      draw('pet4' + p.id, x, y - 3 + Math.sin(t * 7 + p.id) * 2, 65, p.walk ? Math.sin(t * 15) * 0.1 : 0)
      if (p.stun) draw('bubble', x, y, 76)
      if (p.quick) draw('glint', x + 18, y + 14, 72)
      pin(p, x - 16, y - 23, 10)
    }
    if (s.time <= 15) label('宝石双倍', 500, 27, 21, '#fff969')
  }
  function glacier(s) {
    wash(['#393691', '#613587', '#082465'][s.stage - 1], ['#68e8fd', '#ffa2bd', '#20d4b1'][s.stage - 1])
    if (scenes[5].naturalWidth) {
      ctx.globalAlpha = 0.65
      ctx.drawImage(scenes[5], 0, 0, 1000, 500)
      ctx.globalAlpha = 1
    }
    for (let j = 0; j < 3; j++) {
      ctx.beginPath()
      for (let x = 0; x < 1020; x += 12)
        ctx.lineTo(x, 58 + 56 * Math.cos(t * 0.48 + j + x / 134) + 27 * j)
      ctx.lineWidth = 14
      ctx.strokeStyle = ['#95ffdf38', '#f6abff42', '#ffffff18'][j]
      ctx.stroke()
    }
    for (let j = 0; j < 91; j++)
      oval(
        (j * 174 + Math.sin(t + j) * 23) % 1000,
        (j * 277 + t * (12 + (j % 21))) % 500,
        1 + (j % 3),
        1 + (j % 3),
        '#eaffffaa',
      )
    for (const [l, r, y] of s.floors) {
      rect(l, y, r - l, 26, '#2b59a2')
      rect(l, y, r - l, 20, '#4ecef6')
      for (let x = l + 15; x < r - 10; x += 27)
        path(
          [
            [x - 10, y + 7],
            [x, y + 23 + 10 * Math.sin(x)],
            [x + 12, y + 7],
          ],
          '#94edff',
        )
      rect(l, y, r - l, 9, 'white')
      for (let x = l + 9; x < r - 5; x += 16) oval(x, y + 7, 9, 5, 'white')
    }
    label(['冰川谷', '晚霞峰', '极光王座'][s.stage - 1] + '   ' + s.stage + ' / 3', 500, 28, 22)
    if (s.aim) {
      const boss = s.items.find((a) => a.boss)
      if (boss) {
        ctx.save()
        ctx.setLineDash([9, 8])
        ctx.beginPath()
        ctx.moveTo(boss.x, boss.y)
        ctx.lineTo(s.aim.x, s.aim.y)
        ctx.strokeStyle = '#ffbd43'
        ctx.lineWidth = 4
        ctx.stroke()
        ctx.restore()
        oval(s.aim.x, s.aim.y, 19, 19, '#ff225588')
        label('!', s.aim.x, s.aim.y, 24)
      }
    }
    for (const b of s.bolts) {
      oval(b.x, b.y, 17, 17, '#f34182')
      draw('star', b.x, b.y, 52, t * 4)
    }
    for (const a of s.items) {
      oval(a.x, a.y + 22, 24, 6, '#30346866')
      if (a.ice || a.roll) {
        oval(a.x, a.y, 28, 28, '#94d8ff')
        oval(a.x, a.y - 3, 26, 25, 'white')
        draw('blob', a.x, a.y, 48, a.roll ? t * 12 : 0)
        draw('glint', a.x + 16, a.y - 15, 59)
      } else {
        draw(
          a.boss ? 'boss' : 'blob',
          a.x,
          a.y + Math.sin(t * 5) * 3,
          a.boss ? 110 : 69,
          Math.sin(t * 4) * 0.08,
        )
        label(a.hp, a.x, a.y - (a.boss ? 47 : 32), 16)
      }
    }
    for (const b of s.shots) {
      oval(b.x, b.y, 10, 10, palette[b.id])
      oval(b.x, b.y - 2, 8, 8, 'white')
    }
    for (const p of s.players) {
      if (!p.online) continue
      if (p.shield) oval(p.x, p.y - 26, 34, 34, '#fff6')
      draw('pet5' + p.id, p.x, p.y - 25, 73, p.dir * 0.11)
      pin(p, p.x, p.y - 68, 11)
      oval(p.x + 24 * p.face, p.y - 21, 9, 9, 'white')
      if (p.combo > 1) label(p.combo + ' 连击', p.x, p.y - 90, 16, '#fff279')
    }
  }
  function paint(s) {
    if (s.game >= 3) {
      loadEvent(s.game)
      ;[derby, reef, glacier][s.game - 3](s)
    } else {
      backdrop(s.game)
      if (s.game === 2) prompt(s)
      for (const a of s.items) {
        const w = { star: 85, gem: 82, storm: 88, blob: 94, boss: 122 }[a.type]
        draw(a.type, a.x, a.y, w + 3 * Math.sin(t * 6 + a.uid), Math.sin(t * 4 + a.uid) * 0.16)
        if (a.type === 'boss')
          for (let j = 0; j < a.hp; j++) oval(a.x - 10 + j * 10, a.y - 27, 4, 4, '#ff4242')
      }
      for (const b of s.shots) {
        oval(b.x, b.y + 8, 6, 16, '#fffa')
        oval(b.x, b.y, 12, 12, '#fff')
        oval(b.x, b.y, 10, 10, colors[b.id])
        oval(b.x - 3, b.y - 3, 3, 3, 'white')
      }
      const sorted = s.players.filter((p) => p.online).sort((a, b) => a.x - b.x)
      sorted.forEach((p, index) => {
        const stacked = sorted.slice(0, index).filter((q) => p.x - q.x < 67).length
        const y = 433 + Math.sin(t * 5 + p.id) * 4 - Math.min(40, stacked * 12)
        const x = p.x
        const c = colors[p.id]
        if (p.shield) {
          oval(x, y, 70, 70, '#bcfffd77')
          ctx.lineWidth = 5
          ctx.strokeStyle = '#eaffff'
          ctx.stroke()
          draw('glint', x + 54, y - 42, 110)
        }
        oval(x, y + 36, 40, 10, '#16245035')
        oval(x, y + 35, 37, 7, c)
        if (p.hit) ctx.globalAlpha = 0.55
        draw(['jet', 'tank', 'pilot'][s.game] + p.id, x, y, 108, p.dir * 0.13 + Math.sin(t * 5) * 0.055)
        ctx.globalAlpha = 1
        const by = y - 63 - stacked * 21
        pin(p, x, by, 16)
        if (!s.game) {
          if (p.streak >= 3) label(p.streak + ' 连', x + 38, y - 44, 16, '#ffed6d')
          rect(x - 28, y + 46, 56, 6, '#214381')
          rect(x - 28, y + 46, 56 * (1 - p.cd / 4), 6, '#fff779')
        }
        if (s.game === 2 && p.answer)
          label(p.answer === 1 ? '对' : '错', x + 33, y - 33, 23, p.answer === 1 ? '#89ff78' : '#ff889d')
      })
    }
    for (const f of s.fx) {
      const age = 0.7 - f.t
      ctx.globalAlpha = Math.min(1, f.t * 3)
      for (let j = 0; j < 7; j++) {
        const d = age * 115
        oval(
          f.x + Math.sin((j * 6.28) / 7) * d,
          f.y + Math.cos((j * 6.28) / 7) * d - age * 60,
          4,
          4,
          j % 2 ? '#fff986' : colors[f.id],
        )
      }
      label(
        (f.n > 0 ? '+' : '') + f.n,
        f.x,
        Math.max(20, f.y - 30 - age * 107),
        29,
        f.n > 0 ? '#fff155' : '#ff7879',
      )
      ctx.globalAlpha = 1
    }
  }
  function frame(ms) {
    const canvas = $('arena')
    if (canvas && state && !document.hidden) {
      ctx = canvas.getContext('2d')
      ctx.setTransform(1.4, 0, 0, 1.4, 0, 0)
      t = (ms / 1000) % 120
      paint(state)
    }
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
