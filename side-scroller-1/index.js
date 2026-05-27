let canvas = document.getElementById('canvas')
canvas.width = window.innerWidth
canvas.height = window.innerHeight
canvas.style.border = '5px solid pink'

let dims = document.getElementById('dimensions')
let dimensions = 'width: ' + window.innerWidth + ' / height: ' + window.innerHeight

const ctx = canvas.getContext("2d");

ctx.font = "10vw Arial";

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  dimensions = 'width: ' + window.innerWidth + ' / height: ' + window.innerHeight
  dims.innerHTML = dimensions
  ctx.fillText(dimensions, 10, 50);
})