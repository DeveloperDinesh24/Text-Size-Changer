//-------------------------------------------------------------------//
//-------------------------------------------------------------------//
const text = document.querySelector('#text')
const increaseButton = document.querySelector('#increase-btn')
const decreaseButton = document.querySelector('#decrease-btn')
const sizeDisplay = document.querySelector('#size-display')
const limit = document.querySelector('#limit')
let count = 2

//-------------------------------------------------------------------//
const increaseText = () => {
  if (count >= 8) {
    limit.style.display = 'block'
    setTimeout(() => {
      limit.style.display = 'none'
    }, 1000)
    count = 8
  } else {
    count += 0.25
    text.style.fontSize = `${count}em`
    sizeDisplay.innerText = `Size: ${count}em`
  }
}

const decreaseText = () => {
  if (count <= 1) {
    limit.style.display = 'block'
    setTimeout(() => {
      limit.style.display = 'none'
    }, 1000)
    count = 1
  } else {
    count -= 0.25
    text.style.fontSize = `${count}em`
    sizeDisplay.innerText = `Size: ${count}em`
  }
}

//-------------------------------------------------------------------//
increaseButton.addEventListener('click', increaseText)
decreaseButton.addEventListener('click', decreaseText)

//-------------------------------------------------------------------//
//-------------------------------------------------------------------//
