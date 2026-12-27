// Screenshots open in a popup. Without this script they are plain links to the picture.
const links = [...document.querySelectorAll('.screens a')], popup = document.querySelector('dialog'), big = popup.querySelector('img'), words = popup.querySelector('figcaption')
let shown = 0

function show(i) {
  shown = (i + links.length) % links.length
  big.src = links[shown].href
  big.alt = links[shown].firstElementChild.alt
  words.innerHTML = links[shown].nextElementSibling.innerHTML
  if (!popup.open) popup.showModal()
}

links.forEach((link, i) => link.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return // a new tab stays a new tab
  e.preventDefault()
  show(i)
}))
popup.addEventListener('click', (e) => {
  if (e.target.matches('.back')) show(shown - 1)
  else if (e.target.matches('.next')) show(shown + 1)
  else if (!e.target.closest('figcaption')) popup.close()
})
popup.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(shown - 1)
  if (e.key === 'ArrowRight') show(shown + 1)
})

// The way back up only shows once the big picture is out of sight.
const up = document.querySelector('.totop')
new IntersectionObserver(([hero]) => { up.hidden = hero.isIntersecting }).observe(document.querySelector('.hero'))
