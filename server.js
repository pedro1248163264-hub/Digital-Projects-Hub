const crypto = require('crypto')
const express = require('express')
const mongoose = require('mongoose')
const { thumbSvg } = require('./thumbs')

const CATEGORIES = ['Websites', 'Applications', 'Tools', 'Experiments', 'Other']
const STATUSES = ['Live', 'Development', 'Archived']
const SORTS = ['Recently Added', 'Alphabetical', 'Recently Opened', 'Favorites First']
const NAV = [
  { id: 'overview', label: 'Overview', icon: 'layout-grid' },
  { id: 'all', label: 'All Projects', icon: 'layers' },
  { id: 'favorites', label: 'Favorites', icon: 'star' },
  { id: 'recent', label: 'Recently Opened', icon: 'clock' },
]
const CAT_ICONS = { Websites: 'globe', Applications: 'app-window', Tools: 'wrench', Experiments: 'flask-conical', Other: 'shapes' }
const TOASTS = {
  added: 'Project added.',
  saved: 'Changes saved.',
  deleted: 'Project deleted.',
  archived: 'Project archived successfully.',
  restored: 'Project restored successfully.',
}

// ---------- Banco de dados ----------
const Project = mongoose.model('Project', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  url: { type: String, required: true, trim: true },
  description: { type: String, default: '', trim: true },
  category: { type: String, enum: CATEGORIES, default: 'Websites' },
  status: { type: String, enum: STATUSES, default: 'Development' },
  thumb: { type: String, default: '' },
  theme: { type: String, default: 'custom' },
  tags: { type: [String], default: [] },
  favorite: { type: Boolean, default: false },
  archived: { type: Boolean, default: false },
  addedAt: { type: Number, default: () => Date.now() },
  openedAt: { type: Number, default: null },
}))

// Um único documento com as preferências (id fixo "main")
const Settings = mongoose.model('Settings', new mongoose.Schema({
  _id: String,
  newTab: { type: Boolean, default: true },
  showStatus: { type: Boolean, default: true },
}))
const getSettings = async () => (await Settings.findById('main').lean()) || { newTab: true, showStatus: true }

const M = 60_000
const ago = (min) => Date.now() - min * M
const seed = () => [
  { name: 'Nexus', url: 'https://example.com/nexus', description: 'Productivity platform that unifies notes, docs and team workflows.', category: 'Applications', status: 'Live', theme: 'nexus', tags: ['SaaS', 'Teams'], favorite: true, addedAt: ago(60 * 24 * 40), openedAt: ago(25) },
  { name: 'FinanceFlow', url: 'https://example.com/financeflow', description: 'Personal finance dashboard for budgets, goals and cash flow.', category: 'Applications', status: 'Live', theme: 'finance', tags: ['Finance'], favorite: true, addedAt: ago(60 * 24 * 32), openedAt: ago(60 * 3) },
  { name: 'FocusLab', url: 'https://example.com/focuslab', description: 'A calm focus timer with deep-work sessions and daily streaks.', category: 'Tools', status: 'Live', theme: 'focus', tags: ['Timer'], favorite: false, addedAt: ago(60 * 24 * 25), openedAt: ago(60 * 26) },
  { name: 'StudioSpace', url: 'https://example.com/studiospace', description: 'Creative workspace for moodboards, layouts and visual ideas.', category: 'Websites', status: 'Development', theme: 'studio', tags: ['Design'], favorite: false, addedAt: ago(60 * 24 * 18), openedAt: ago(60 * 24 * 4) },
  { name: 'Insight', url: 'https://example.com/insight', description: 'Data visualization platform that turns raw numbers into stories.', category: 'Applications', status: 'Development', theme: 'insight', tags: ['Data', 'Charts'], favorite: true, addedAt: ago(60 * 24 * 12), openedAt: ago(60 * 24 * 2) },
  { name: 'LinkBase', url: 'https://example.com/linkbase', description: 'Resource organization tool for links, references and reading lists.', category: 'Tools', status: 'Live', theme: 'linkbase', tags: ['Bookmarks'], favorite: false, addedAt: ago(60 * 24 * 9), openedAt: ago(60 * 24 * 6) },
  { name: 'TaskPilot', url: 'https://example.com/taskpilot', description: 'Task management application with clean lists and smart focus.', category: 'Applications', status: 'Live', theme: 'task', tags: ['Tasks'], favorite: false, addedAt: ago(60 * 24 * 5), openedAt: ago(60 * 7) },
  { name: 'MarketView', url: 'https://example.com/marketview', description: 'Market analysis dashboard with live tickers and trend signals.', category: 'Websites', status: 'Archived', theme: 'market', tags: ['Markets'], favorite: false, addedAt: ago(60 * 24 * 3), openedAt: null },
  { name: 'Playground', url: 'https://example.com/playground', description: 'Experimental digital projects, prototypes and creative code.', category: 'Experiments', status: 'Development', theme: 'play', tags: ['Prototype', 'Creative'], favorite: true, addedAt: ago(60 * 24), openedAt: ago(60 * 24 * 9) },
]

// ---------- Helpers ----------
function timeAgo(ts) {
  if (!ts) return 'Never opened'
  const m = Math.max(1, Math.round((Date.now() - ts) / M))
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`
  const d = Math.round(h / 24)
  return d === 1 ? 'Yesterday' : `${d} days ago`
}

const meta = (v) => ({
  overview: ['Overview', 'Your command center at a glance.'],
  all: ['All Projects', 'Everything you have built, in one place.'],
  favorites: ['Favorites', 'The projects you reach for most.'],
  recent: ['Recently Opened', 'Pick up right where you left off.'],
  archived: ['Archived Projects', "Projects you've hidden from your main workspace."],
  settings: ['Settings', 'Tune Digital Hub to your workflow.'],
}[v] || [v.slice(4), `Projects filed under ${v.slice(4).toLowerCase()}.`])

const validUrl = (v) => { try { return /^https?:$/.test(new URL(v).protocol) } catch { return false } }

// Converte o formulário em dados válidos (ou null se inválido)
function parseForm(b) {
  const name = String(b.name || '').trim()
  const url = String(b.url || '').trim()
  if (!name || !validUrl(url)) return null
  const thumb = String(b.thumb || '').trim()
  const tags = [...new Set(String(b.tags || '').split(',').map((t) => t.trim()).filter(Boolean))].slice(0, 6)
  return {
    name,
    url,
    description: String(b.description || '').trim(),
    category: CATEGORIES.includes(b.category) ? b.category : 'Other',
    status: STATUSES.includes(b.status) ? b.status : 'Development',
    thumb: validUrl(thumb) ? thumb : '',
    tags,
    favorite: b.favorite === 'on',
  }
}

// Volta para a página de onde veio o formulário (campo "next"), com um aviso opcional
function goBack(req, res, toast) {
  let next = req.body.next
  if (typeof next !== 'string' || !next.startsWith('/') || next.startsWith('//')) next = '/'
  const u = new URL(next, 'http://x')
  u.searchParams.delete('toast')
  if (toast) u.searchParams.set('toast', toast)
  res.redirect(u.pathname + u.search)
}

// ---------- App ----------
const app = express()
app.set('view engine', 'ejs')
Object.assign(app.locals, { authEnabled: !!process.env.ADMIN_PASSWORD, CATEGORIES, STATUSES, SORTS, NAV, CAT_ICONS, timeAgo, thumbSvg })

app.set('trust proxy', 1) // Render fica atrás de um proxy HTTPS
app.use(express.static('public'))
app.use(express.urlencoded({ extended: false }))
app.get('/healthz', (req, res) => res.send('ok'))

// ---------- Login (só senha) ----------
// Defina ADMIN_PASSWORD para proteger o site. Sem ela, o site fica aberto.
const PASSWORD = process.env.ADMIN_PASSWORD
const sha = (v) => crypto.createHmac('sha256', 'digital-hub').update(String(v)).digest()
const safeEqual = (a, b) => crypto.timingSafeEqual(sha(a), sha(b))
const TOKEN = PASSWORD ? sha('session:' + PASSWORD).toString('hex') : ''
const cookieOf = (req, name) => {
  const part = (req.headers.cookie || '').split(';').map((c) => c.trim()).find((c) => c.startsWith(name + '='))
  return part ? part.slice(name.length + 1) : ''
}
const setSession = (req, res, value, maxAge) =>
  res.set('Set-Cookie', `dh_auth=${value}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${req.secure ? '; Secure' : ''}`)

app.get('/login', (req, res) => (PASSWORD ? res.render('login', { error: false }) : res.redirect('/')))
app.post('/login', async (req, res) => {
  if (!PASSWORD) return res.redirect('/')
  if (safeEqual(req.body.password || '', PASSWORD)) {
    setSession(req, res, TOKEN, 60 * 60 * 24 * 30) // lembra por 30 dias
    return res.redirect('/')
  }
  await new Promise((r) => setTimeout(r, 1000)) // atrasa tentativas erradas
  res.status(401).render('login', { error: true })
})
app.post('/logout', (req, res) => {
  setSession(req, res, '', 0)
  res.redirect('/login')
})

// Tudo abaixo exige estar logado
app.use((req, res, next) => {
  if (!PASSWORD || safeEqual(cookieOf(req, 'dh_auth'), TOKEN)) return next()
  res.redirect('/login')
})

app.get('/', async (req, res) => {
  const view = String(req.query.view || 'overview')
  const isCat = view.startsWith('cat:') && CATEGORIES.includes(view.slice(4))
  if (!['overview', 'all', 'favorites', 'recent', 'archived', 'settings'].includes(view) && !isCat) return res.redirect('/')

  const chip = CATEGORIES.includes(req.query.cat) ? req.query.cat : 'All'
  const q = String(req.query.q || '').trim()
  const sort = SORTS.includes(req.query.sort) ? req.query.sort : 'Recently Added'

  const [projects, prefs] = await Promise.all([Project.find().lean(), getSettings()])
  const active = projects.filter((p) => !p.archived)

  // filtros (mesma lógica do App.tsx)
  let list = projects.filter((p) => (view === 'archived' ? p.archived : !p.archived))
  if (view === 'favorites') list = list.filter((p) => p.favorite)
  if (view === 'recent') list = list.filter((p) => p.openedAt)
  if (isCat) list = list.filter((p) => p.category === view.slice(4))
  else if (chip !== 'All') list = list.filter((p) => p.category === chip)
  if (q) {
    const needle = q.toLowerCase()
    list = list.filter((p) => [p.name, p.description, p.category, ...p.tags].some((s) => s.toLowerCase().includes(needle)))
  }
  const s = view === 'recent' ? 'Recently Opened' : sort
  list.sort((a, b) =>
    s === 'Alphabetical' ? a.name.localeCompare(b.name)
    : s === 'Recently Opened' ? (b.openedAt || 0) - (a.openedAt || 0)
    : s === 'Favorites First' ? Number(b.favorite) - Number(a.favorite) || b.addedAt - a.addedAt
    : b.addedAt - a.addedAt)

  const day = 864e5
  const groups = view === 'recent'
    ? [['Today', list.filter((p) => Date.now() - p.openedAt < day)], ['Earlier', list.filter((p) => Date.now() - p.openedAt >= day)]].filter(([, l]) => l.length)
    : [['', list]]

  const stats = [
    { label: 'Total Projects', value: active.length, icon: 'layers', note: `${active.filter((p) => p.status === 'Live').length} live` },
    { label: 'Favorites', value: active.filter((p) => p.favorite).length, icon: 'star', note: 'Pinned for quick access' },
    { label: 'Recently Added', value: active.filter((p) => Date.now() - p.addedAt < 7 * day).length, icon: 'plus', note: 'In the last 7 days' },
  ]

  // monta links preservando o estado atual (view, categoria, ordenação, busca)
  const href = (o = {}) => {
    const m = { view, cat: chip === 'All' ? '' : chip, sort: sort === 'Recently Added' ? '' : sort, q, ...o }
    if (m.view === 'overview') m.view = ''
    const p = new URLSearchParams()
    for (const [k, v] of Object.entries(m)) if (v) p.set(k, v)
    return '/' + (p.size ? '?' + p : '')
  }

  const noProjects = projects.length === 0 && view !== 'archived'
  const emptyKind = noProjects ? 'none' : q ? 'search' : ['archived', 'favorites', 'recent'].includes(view) ? view : 'search'
  const [title, subtitle] = meta(view)

  res.render('index', {
    view, title, subtitle, chip, q, sort, list, groups, active, projects, stats, prefs,
    href, currentUrl: href(), emptyKind, noProjects, toast: TOASTS[req.query.toast] || null,
  })
})

// ---------- Projetos ----------
app.post('/projects', async (req, res) => {
  const data = parseForm(req.body)
  if (data) await Project.create({ ...data, theme: 'custom', addedAt: Date.now(), openedAt: null })
  goBack(req, res, data && 'added')
})

app.post('/projects/:id', async (req, res) => {
  const data = parseForm(req.body)
  if (data) await Project.findByIdAndUpdate(req.params.id, data)
  goBack(req, res, data && 'saved')
})

app.post('/projects/:id/favorite', async (req, res) => {
  const p = await Project.findById(req.params.id)
  if (p) await p.updateOne({ favorite: !p.favorite })
  goBack(req, res)
})

app.post('/projects/:id/archive', async (req, res) => {
  const p = await Project.findById(req.params.id)
  if (p) await p.updateOne({ archived: !p.archived })
  goBack(req, res, p && (p.archived ? 'restored' : 'archived'))
})

app.post('/projects/:id/delete', async (req, res) => {
  await Project.findByIdAndDelete(req.params.id)
  goBack(req, res, 'deleted')
})

// Registra o "último acesso" e redireciona para o site do projeto
app.get('/projects/:id/open', async (req, res) => {
  const p = await Project.findByIdAndUpdate(req.params.id, { openedAt: Date.now() })
  res.redirect(p && validUrl(p.url) ? p.url : '/')
})

// ---------- Configurações ----------
app.post('/settings/toggle/:key', async (req, res) => {
  const key = req.params.key
  if (['newTab', 'showStatus'].includes(key)) {
    const s = await getSettings()
    await Settings.findByIdAndUpdate('main', { [key]: !s[key] }, { upsert: true })
  }
  goBack(req, res)
})
app.post('/settings/clear-recent', async (req, res) => {
  await Project.updateMany({}, { openedAt: null })
  goBack(req, res)
})
app.post('/settings/restore-demo', async (req, res) => {
  await Project.deleteMany({})
  await Project.insertMany(seed())
  goBack(req, res)
})
app.post('/settings/remove-all', async (req, res) => {
  await Project.deleteMany({})
  goBack(req, res)
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).send('Something went wrong.')
})

// ---------- Start ----------
async function start() {
  if (!process.env.MONGODB_URI) throw new Error('Defina a variável de ambiente MONGODB_URI')
  await mongoose.connect(process.env.MONGODB_URI)
  // Primeira execução: cria as preferências e os projetos de exemplo
  if (!(await Settings.exists({ _id: 'main' }))) {
    await Settings.create({ _id: 'main' })
    if (!(await Project.exists({}))) await Project.insertMany(seed())
  }
  const port = process.env.PORT || 3000
  app.listen(port, () => console.log(`Digital Hub rodando na porta ${port}`))

  // Auto-ping a cada 12 min para o Render (plano gratuito) não hibernar o site.
  // RENDER_EXTERNAL_URL é definida automaticamente pelo Render; localmente não pinga.
  const pingUrl = process.env.PING_URL || process.env.RENDER_EXTERNAL_URL
  if (pingUrl) {
    const ping = () => fetch(pingUrl.replace(/\/$/, '') + '/healthz')
      .then((r) => console.log(`auto-ping: ${r.status}`))
      .catch((e) => console.error('auto-ping falhou:', e.message))
    setInterval(ping, 12 * 60 * 1000)
  }
}
start().catch((err) => { console.error(err); process.exit(1) })
