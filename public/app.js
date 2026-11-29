lucide.createIcons()

const $ = (s, r = document) => r.querySelector(s)

// ----- Menu lateral (mobile) -----
const drawer = $('#drawer')
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-drawer-open]')) drawer.classList.remove('hidden')
  if (e.target.closest('[data-drawer-close]')) drawer.classList.add('hidden')
})

// ----- Menu "..." dos cards (clique no botão ou botão direito no card) -----
let openMenu = null
const closeMenu = () => {
  if (!openMenu) return
  $('[data-menu]', openMenu).classList.add('hidden')
  openMenu.classList.remove('z-30')
  openMenu = null
}
const showMenu = (card, forceOpen) => {
  const wasOpen = openMenu === card
  closeMenu()
  if (wasOpen && !forceOpen) return
  $('[data-menu]', card).classList.remove('hidden')
  card.classList.add('z-30')
  openMenu = card
}
document.addEventListener('click', (e) => {
  const toggle = e.target.closest('[data-menu-toggle]')
  if (toggle) return showMenu(toggle.closest('[data-card]'))
  if (!e.target.closest('[data-menu]')) closeMenu()
})
document.addEventListener('contextmenu', (e) => {
  const card = e.target.closest('[data-card]')
  if (card) { e.preventDefault(); showMenu(card, true) }
})
document.addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu())

// ----- Dropdown de ordenação -----
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-toggle]')
  document.querySelectorAll('#sortMenu').forEach((m) => {
    if (btn && m === $(btn.dataset.toggle)) m.classList.toggle('hidden')
    else m.classList.add('hidden')
  })
})

// ----- Modais -----
const projectDialog = $('#projectDialog')
const projectForm = $('#projectForm')
const deleteDialog = $('#deleteDialog')

function openProject(p) {
  projectForm.reset()
  projectForm.action = p ? `/projects/${p.id}` : '/projects'
  $('#dTitle').textContent = p ? 'Edit project' : 'Add project'
  $('#dSub').textContent = p ? 'Update the details of this project.' : 'Add a new website, app or tool to your hub.'
  $('#dSubmit').textContent = p ? 'Save Changes' : 'Add Project'
  if (p) {
    const f = projectForm.elements
    f.name.value = p.name
    f.url.value = p.url
    f.description.value = p.description
    f.category.value = p.category
    f.status.value = p.status
    f.thumb.value = p.thumb
    f.tags.value = p.tags.join(', ')
    f.favorite.checked = p.favorite
  }
  projectDialog.showModal()
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-add]')) return openProject(null)
  const edit = e.target.closest('[data-edit]')
  if (edit) { closeMenu(); return openProject(JSON.parse(edit.dataset.edit)) }
  const del = e.target.closest('[data-delete]')
  if (del) {
    closeMenu()
    $('#deleteForm').action = `/projects/${del.dataset.delete}/delete`
    $('#delName').textContent = del.dataset.name
    return deleteDialog.showModal()
  }
  if (e.target.closest('[data-close]')) e.target.closest('dialog').close()
})
// clicar fora do modal (no backdrop) fecha
for (const d of [projectDialog, deleteDialog]) d.addEventListener('mousedown', (e) => e.target === d && d.close())

// ----- Aviso (toast) -----
const toast = $('#toast')
if (toast) {
  const u = new URL(location.href)
  u.searchParams.delete('toast')
  history.replaceState(null, '', u)
  setTimeout(() => toast.remove(), 2600)
}
