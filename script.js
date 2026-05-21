const cursor = document.querySelector('#cursor')
const ring = document.querySelector('#cursor-ring')

// These store the current mouse position
let mouseX = 0, mouseY = 0

// These store the ring's lagging position
let ringX = 0, ringY = 0

// Every time the mouse moves, update mouseX and mouseY
document.addEventListener('mousemove', function(e) {
  mouseX = e.clientX
  mouseY = e.clientY

  // Snap the dot directly to cursor
  cursor.style.left = mouseX + 'px'
  cursor.style.top = mouseY + 'px'
})

// The ring lags behind using a loop
function animateRing() {
  // Move ring 12% of the way toward the mouse each frame
  ringX += (mouseX - ringX) * 0.12
  ringY += (mouseY - ringY) * 0.12

  ring.style.left = ringX + 'px'
  ring.style.top = ringY + 'px'

  // requestAnimationFrame runs this ~60 times per second
  requestAnimationFrame(animateRing)
}

animateRing() // kick it off

const interactives = document.querySelectorAll('a, button, .project-card')

interactives.forEach(function(el) {
  el.addEventListener('mouseenter', function() {
    cursor.style.transform = 'translate(-50%, -50%) scale(2.5)'
    cursor.style.background = '#b6ff57'
  })
  el.addEventListener('mouseleave', function() {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)'
    cursor.style.background = '#ff4d00'
  })
})

// IntersectionObserver fires a callback when elements
// enter or leave the visible screen area
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      // Element is now visible — add the class
      entry.target.classList.add('visible')
    }
  })
}, { threshold: 0.15 }) // fire when 15% of element is visible

// Watch every element with class fade-up
document.querySelectorAll('.fade-up').forEach(function(el) {
  observer.observe(el)
})

const sections = document.querySelectorAll('section')
const navLinks = document.querySelectorAll('nav ul a')

window.addEventListener('scroll', function() {
  let current = ''

  sections.forEach(function(section) {
    // If we've scrolled past the top of this section
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute('id')
    }
  })

  navLinks.forEach(function(link) {
    link.style.color = ''  // reset all
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#b6ff57'  // highlight active
    }
  })
})