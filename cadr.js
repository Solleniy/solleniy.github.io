const find = selector => document.querySelector(selector)
const menu = find('nav details')
const modal = find('dialog')
const rooms = document.querySelectorAll('article')
const tabs = document.querySelectorAll('[aria-pressed]')
const form = find('form')
let index = 0

document.addEventListener('click', event => {
  if (!event.target.closest('nav summary')) menu.open = false
  if (event.target === modal) modal.close()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') menu.open = false
})

const notice = find('aside')
try { notice.hidden = localStorage.getItem('cadr') === 'yes' } catch {}
find('aside button').onclick = () => {
  notice.hidden = true
  try { localStorage.setItem('cadr', 'yes') } catch {}
}

function showRoom(number) {
  index = (number + rooms.length) % rooms.length
  const room = rooms[index]
  find('#photo').alt=room.querySelector('img').alt
  find('#photo').src = room.querySelector('img').src
  find('#title').textContent = room.querySelector('h3').textContent
  find('#info').textContent = room.querySelector('b').textContent + '. ' + room.querySelector('p').textContent + '.'
  find('output').value = ''
}

tabs.forEach((tab, i) => {
  tab.onclick = () => {
    tabs.forEach(item => item.setAttribute('aria-pressed', item === tab))
    form.hidden = i === 1
    form.nextElementSibling.hidden = i === 0
  }
})
rooms.forEach((room, i) => {
  room.querySelector('button').onclick = () => {
    showRoom(i)
    tabs[0].click()
    modal.showModal()
    modal.scrollTop = 0
  }
})
document.querySelectorAll('[data-component="slider"] button').forEach((button, i) => {
  button.onclick = () => showRoom(index + (i ? 1 : -1))
})
find('#close').onclick = () => modal.close()

const date = find('[type=date]')
const now = new Date()
date.min = new Date(now - now.getTimezoneOffset()*60000).toISOString().slice(0,10)
form.oninput = () => find('output').value = ''
form.onsubmit = event => {
  event.preventDefault()
  const start = new Date(date.value + 'T' + find('[type=time]').value + ':00+03:00')
  find('output').value = start <= new Date() ? 'Выберите будущее время.' :
    'Данные проверены. Учебная заявка не отправлена.'
}

rooms.forEach(room=>room.querySelector('img').onclick=()=>room.querySelector('button').click())
modal.addEventListener('keydown',e=>{
 if(e.target.matches('input'))return
 if(e.key==='ArrowLeft')showRoom(index-1)
 if(e.key==='ArrowRight')showRoom(index+1)
})
