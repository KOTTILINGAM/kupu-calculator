// Calculator logic
const display = document.getElementById('display')
const historyEl = document.getElementById('history')
const currentEl = document.getElementById('current')
const keys = document.querySelector('.keys')

let current = '0'
let previous = null
let operator = null
let waitingForNew = false

function updateDisplay(){
  currentEl.textContent = current
  historyEl.textContent = previous ? `${previous} ${operator || ''}` : ''
}

function inputDigit(d){
  if(waitingForNew){
    current = d
    waitingForNew = false
  } else {
    if(current === '0' && d !== '.'){
      current = d
    } else {
      // prevent multiple leading zeros
      if(current === '0' && d === '0') return
      current = current + d
    }
  }
  updateDisplay()
}

function inputDecimal(){
  if(waitingForNew){
    current = '0.'
    waitingForNew = false
    updateDisplay()
    return
  }
  if(!current.includes('.')){
    current += '.'
    updateDisplay()
  }
}

function clearAll(){
  current = '0'
  previous = null
  operator = null
  waitingForNew = false
  updateDisplay()
}

function performOperation(nextOp){
  const inputValue = parseFloat(current)
  if(operator && waitingForNew){
    operator = nextOp
    updateDisplay()
    return
  }

  if(previous == null){
    previous = inputValue
  } else if(operator){
    const result = calculate(previous, inputValue, operator)
    previous = result
    current = String(result)
  }

  operator = nextOp
  waitingForNew = true
  updateDisplay()
}

function calculate(a, b, op){
  switch(op){
    case '+': return round(a + b)
    case '-': return round(a - b)
    case '*': return round(a * b)
    case '/': return b === 0 ? 'Error' : round(a / b)
  }
  return b
}

function round(v){
  if(typeof v === 'number'){
    return Math.round((v + Number.EPSILON) * 1e12) / 1e12
  }
  return v
}

function handleEquals(){
  const inputValue = parseFloat(current)
  if(operator == null || previous == null) return
  const result = calculate(previous, inputValue, operator)
  current = String(result)
  previous = null
  operator = null
  waitingForNew = true
  updateDisplay()
}

keys.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  if(!btn) return
  const action = btn.dataset.action
  const value = btn.dataset.value

  // button press animation class
  btn.classList.add('pressed')
  setTimeout(()=>btn.classList.remove('pressed'), 120)

  if(!action){
    if(value === '.') inputDecimal()
    else inputDigit(value)
    return
  }

  if(action === 'clear'){
    clearAll()
    return
  }

  if(action === 'op'){
    performOperation(value)
    return
  }

  if(action === 'equals'){
    handleEquals()
    return
  }
})

// keyboard support
window.addEventListener('keydown', (e) => {
  if((e.key >= '0' && e.key <= '9')){
    inputDigit(e.key)
    return
  }
  if(e.key === '.') inputDecimal()
  if(e.key === 'Enter' || e.key === '='){
    handleEquals()
    return
  }
  if(e.key === 'Backspace'){
    // simple backspace behavior
    if(current.length > 1){
      current = current.slice(0,-1)
    } else {
      current = '0'
    }
    updateDisplay()
    return
  }
  if(['+','-','*','/'].includes(e.key)){
    performOperation(e.key)
    return
  }
  if(e.key.toLowerCase() === 'c') clearAll()
})

// init
updateDisplay()

// ========== THEME SWITCHER ==========
const themeBtns = document.querySelectorAll('.theme-btn')

themeBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const theme = e.target.dataset.theme
    
    // Remove active class from all buttons
    themeBtns.forEach(b => b.classList.remove('active'))
    e.target.classList.add('active')
    
    // Remove all theme classes from body
    document.body.classList.remove('theme-cat', 'theme-flower', 'theme-bride')
    
    // Add the selected theme class (skip for default gold theme)
    if(theme !== 'gold'){
      document.body.classList.add(`theme-${theme}`)
    }
    
    // Save theme preference to localStorage
    localStorage.setItem('kupuTheme', theme)
  })
})

// Load saved theme on page load
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('kupuTheme') || 'gold'
  const btn = document.querySelector(`[data-theme="${savedTheme}"]`)
  if(btn){
    btn.click()
  }
})

// ========== HEART ANIMATION ==========
const heartToggle = document.getElementById('heartToggle')
const heartsContainer = document.getElementById('hearts-container')

const heartTypes = [
  {emoji: '❤️', name: 'Red'},
  {emoji: '🩷', name: 'Pink'},
  {emoji: '💜', name: 'Purple'},
  {emoji: '💙', name: 'Blue'},
  {emoji: '💛', name: 'Yellow'},
  {emoji: '💚', name: 'Green'},
]

let isHeartAnimating = false

heartToggle.addEventListener('click', () => {
  if(isHeartAnimating) return
  isHeartAnimating = true
  
  // Show multiple animated hearts
  for(let i = 0; i < 15; i++){
    setTimeout(() => {
      createAnimatedHeart()
    }, i * 100)
  }
  
  setTimeout(() => {
    isHeartAnimating = false
  }, 3000)
})

function createAnimatedHeart(){
  const heart = document.createElement('div')
  const heartType = heartTypes[Math.floor(Math.random() * heartTypes.length)]
  
  heart.textContent = heartType.emoji
  heart.className = 'heart pulse'
  heart.style.fontSize = '2.5rem'
  
  // Random starting position
  const startX = Math.random() * (window.innerWidth - 50)
  const startY = window.innerHeight - 50
  
  // Random horizontal drift
  const driftX = (Math.random() - 0.5) * 300
  
  heart.style.left = startX + 'px'
  heart.style.top = startY + 'px'
  heart.style.setProperty('--tx', driftX + 'px')
  
  heartsContainer.appendChild(heart)
  
  // Remove element after animation completes
  setTimeout(() => {
    heart.remove()
  }, 3100)
}

// Alternative: Click anywhere on the page to spawn hearts
document.addEventListener('dblclick', (e) => {
  if(heartsContainer && !isHeartAnimating){
    isHeartAnimating = true
    for(let i = 0; i < 8; i++){
      setTimeout(() => {
        createHeartAtPosition(e.clientX, e.clientY)
      }, i * 80)
    }
    setTimeout(() => {
      isHeartAnimating = false
    }, 2000)
  }
})

function createHeartAtPosition(x, y){
  const heart = document.createElement('div')
  const heartType = heartTypes[Math.floor(Math.random() * heartTypes.length)]
  
  heart.textContent = heartType.emoji
  heart.className = 'heart'
  heart.style.fontSize = '2.5rem'
  
  // Burst effect from click position
  const angle = (Math.random() * Math.PI * 2)
  const velocity = 3 + Math.random() * 4
  const tx = Math.cos(angle) * velocity * 80
  const ty = Math.sin(angle) * velocity * 60
  
  heart.style.left = x + 'px'
  heart.style.top = y + 'px'
  heart.style.setProperty('--tx', tx + 'px')
  
  heartsContainer.appendChild(heart)
  
  // Force reflow to ensure animation plays
  void heart.offsetWidth
  
  // Animate
  setTimeout(() => {
    heart.style.animation = 'none'
    heart.style.transform = `translateY(${-200 - ty}px) translateX(${tx}px) scale(0) rotate(360deg)`
    heart.style.opacity = '0'
    heart.style.transition = 'all 2s ease-out'
  }, 10)
  
  setTimeout(() => {
    heart.remove()
  }, 2100)
}

// ========== CAR GAME ==========
const gameToggle = document.getElementById('gameToggle')
const gameModal = document.getElementById('gameModal')
const closeGame = document.getElementById('closeGame')
const startGameBtn = document.getElementById('startGame')
const stopGameBtn = document.getElementById('stopGame')
const gameBoard = document.getElementById('gameBoard')
const carEl = document.getElementById('car')
const starEl = document.getElementById('star')
const scoreEl = document.getElementById('score')
const gameStatus = document.getElementById('gameStatus')

let carPos = 50
let isGameRunning = false
let score = 0
let starPos = {x: 75, y: 50}
let carVertical = 80
const gameKeys = {}

gameToggle.addEventListener('click', () => {
  gameModal.classList.add('active')
  score = 0
  scoreEl.textContent = score
  gameStatus.textContent = 'Use Arrow Keys or WASD to move'
})

closeGame.addEventListener('click', () => {
  gameModal.classList.remove('active')
  stopGame()
})

gameModal.addEventListener('click', (e) => {
  if(e.target === gameModal) {
    gameModal.classList.remove('active')
    stopGame()
  }
})

startGameBtn.addEventListener('click', () => {
  if(isGameRunning) return
  isGameRunning = true
  score = 0
  scoreEl.textContent = score
  carPos = 50
  carVertical = 80
  gameStatus.textContent = 'Move with WASD or Arrow Keys! ↑↓←→'
  spawnNewStar()
  gameLoop()
})

stopGameBtn.addEventListener('click', stopGame)

function stopGame(){
  isGameRunning = false
  gameStatus.textContent = 'Game Stopped'
  gameKeys = {}
}

function spawnNewStar(){
  starPos.x = Math.random() * 90 + 5
  starPos.y = Math.random() * 70 + 10
  starEl.style.left = starPos.x + '%'
  starEl.style.top = starPos.y + '%'
}

function checkCollision(){
  const carRect = carEl.getBoundingClientRect()
  const starRect = starEl.getBoundingClientRect()
  const distance = Math.hypot(carRect.left - starRect.left, carRect.top - starRect.top)
  return distance < 60
}

function gameLoop(){
  if(!isGameRunning) return

  // Move car based on keys pressed
  if(gameKeys['ArrowLeft'] || gameKeys['a'] || gameKeys['A']){
    carPos = Math.max(5, carPos - 2)
  }
  if(gameKeys['ArrowRight'] || gameKeys['d'] || gameKeys['D']){
    carPos = Math.min(95, carPos + 2)
  }
  if(gameKeys['ArrowUp'] || gameKeys['w'] || gameKeys['W']){
    carVertical = Math.max(10, carVertical - 2)
  }
  if(gameKeys['ArrowDown'] || gameKeys['s'] || gameKeys['S']){
    carVertical = Math.min(90, carVertical + 2)
  }

  carEl.style.left = carPos + '%'
  carEl.style.bottom = carVertical + '%'

  // Check collision
  if(checkCollision()){
    score++
    scoreEl.textContent = score
    spawnNewStar()
  }

  requestAnimationFrame(gameLoop)
}

// Keyboard controls
window.addEventListener('keydown', (e) => {
  // Prevent default for arrow keys and WASD when game is running
  if(isGameRunning && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'W', 'a', 'A', 's', 'S', 'd', 'D'].includes(e.key)){
    e.preventDefault()
  }
  gameKeys[e.key] = true
  
  // Send AI message with Enter key
  if(e.key === 'Enter' && document.activeElement.id === 'aiQuestion'){
    e.preventDefault()
    sendAIMessage()
  }
})

window.addEventListener('keyup', (e) => {
  gameKeys[e.key] = false
})

// ========== AI ASSISTANT ==========
const aiToggle = document.getElementById('aiToggle')
const aiModal = document.getElementById('aiModal')
const closeAI = document.getElementById('closeAI')
const aiQuestion = document.getElementById('aiQuestion')
const aiSend = document.getElementById('aiSend')
const chatBox = document.getElementById('chatBox')
const langBtns = document.querySelectorAll('.lang-btn')

let selectedLanguage = 'both'

langBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    langBtns.forEach(b => b.classList.remove('active'))
    e.target.classList.add('active')
    selectedLanguage = e.target.dataset.lang
  })
})

aiToggle.addEventListener('click', () => {
  aiModal.classList.add('active')
  aiQuestion.focus()
})

closeAI.addEventListener('click', () => {
  aiModal.classList.remove('active')
})

aiModal.addEventListener('click', (e) => {
  if(e.target === aiModal){
    aiModal.classList.remove('active')
  }
})

aiSend.addEventListener('click', sendAIMessage)

function sendAIMessage(){
  const question = aiQuestion.value.trim()
  if(!question) return
  
  // Add user message
  addChatMessage(question, 'user')
  aiQuestion.value = ''
  
  // Simulate AI thinking
  setTimeout(() => {
    const answer = getAIAnswer(question)
    addChatMessage(answer, 'ai')
  }, 500)
}

function addChatMessage(text, sender){
  const msgEl = document.createElement('div')
  msgEl.className = `chat-message ${sender}-message`
  msgEl.innerHTML = `<p>${text}</p>`
  chatBox.appendChild(msgEl)
  chatBox.scrollTop = chatBox.scrollHeight
}

function getAIAnswer(question){
  const q = question.toLowerCase()
  let enAnswer = ''
  let taAnswer = ''
  
  // Basic math question patterns
  if(q.includes('what is') || q.includes('calculate') || q.includes('solve')){
    const numbers = question.match(/\d+\.?\d*/g) || []
    if(numbers.length >= 2){
      if(q.includes('plus') || q.includes('+') || q.includes('add')){
        const result = parseFloat(numbers[0]) + parseFloat(numbers[1])
        enAnswer = `${numbers[0]} + ${numbers[1]} = ${result}`
        taAnswer = `${numbers[0]} + ${numbers[1]} = ${result}`
      }
      if(q.includes('minus') || q.includes('-') || q.includes('subtract')){
        const result = parseFloat(numbers[0]) - parseFloat(numbers[1])
        enAnswer = `${numbers[0]} - ${numbers[1]} = ${result}`
        taAnswer = `${numbers[0]} - ${numbers[1]} = ${result}`
      }
      if(q.includes('multiply') || q.includes('×') || q.includes('*') || q.includes('times')){
        const result = parseFloat(numbers[0]) * parseFloat(numbers[1])
        enAnswer = `${numbers[0]} × ${numbers[1]} = ${result}`
        taAnswer = `${numbers[0]} × ${numbers[1]} = ${result}`
      }
      if(q.includes('divide') || q.includes('÷') || q.includes('/')){
        const result = parseFloat(numbers[1]) !== 0 ? (parseFloat(numbers[0]) / parseFloat(numbers[1])).toFixed(2) : 'Cannot divide by zero'
        enAnswer = `${numbers[0]} ÷ ${numbers[1]} = ${result}`
        taAnswer = `${numbers[0]} ÷ ${numbers[1]} = ${result}`
      }
    }
  }
  
  if(q.includes('square') && q.match(/\d+/)){
    const num = parseFloat(q.match(/\d+/)[0])
    enAnswer = `${num}² = ${num * num}`
    taAnswer = `${num}² = ${num * num}`
  }
  
  if(q.includes('sqrt') || q.includes('square root')){
    const num = parseFloat(q.match(/\d+/)?.[0] || 0)
    if(num > 0){
      enAnswer = `√${num} ≈ ${Math.sqrt(num).toFixed(4)}`
      taAnswer = `√${num} ≈ ${Math.sqrt(num).toFixed(4)}`
    }
  }
  
  if(q.includes('percentage') || q.includes('%')){
    const nums = question.match(/\d+/g)
    if(nums && nums.length >= 2){
      const result = (parseInt(nums[0]) / 100) * parseInt(nums[1])
      enAnswer = `${nums[0]}% of ${nums[1]} = ${result.toFixed(2)}`
      taAnswer = `${nums[0]}% ${nums[1]} இன் = ${result.toFixed(2)}`
    }
  }
  
  if(q.includes('pi')){
    enAnswer = `π (Pi) ≈ 3.14159... It's the circumference to diameter ratio!`
    taAnswer = `π (பை) ≈ 3.14159... இது சுற்றளவை விட்டத்திற்கு வகுக்கும் விகிதம்!`
  }
  
  if(q.includes('factorial')){
    const num = parseInt(q.match(/\d+/)?.[0] || 0)
    if(num >= 0 && num <= 20){
      let result = 1
      for(let i = 2; i <= num; i++) result *= i
      enAnswer = `${num}! = ${result}`
      taAnswer = `${num}! = ${result}`
    } else {
      enAnswer = `Factorial only for 0-20`
      taAnswer = `தொடர்பெருக்கம் வெறும் 0-20க்கு`
    }
  }
  
  if(q.includes('even') || q.includes('odd')){
    const num = parseInt(q.match(/\d+/)?.[0] || 0)
    enAnswer = `${num} is ${num % 2 === 0 ? 'even' : 'odd'}`
    taAnswer = `${num} ${num % 2 === 0 ? 'சம' : 'ஒற்றை'} எண்`
  }
  
  if(!enAnswer){
    const responses = [
      {en: 'Try: "10 plus 5?" or "20 divided by 4?"', ta: 'முயல்க: "10 கூட்டல் 5?" அல்லது "20 வகுத்தல் 4?"'},
      {en: 'Ask: "Calculate 5 × 3" or "100 minus 25?"', ta: 'கேள்வி: "5 × 3 கணக்கிடவும்" அல்லது "100 கழிக்கும் 25?"'},
      {en: 'I know: square root, factorial, percentages, even/odd!', ta: 'நான் தெரியும்: வர்க்க மூல, தொடர்பெருக்கம், சதவீதம்!'}
    ]
    const r = responses[Math.floor(Math.random() * responses.length)]
    enAnswer = r.en
    taAnswer = r.ta
  }
  
  // Format based on language selection
  if(selectedLanguage === 'both'){
    return `<strong>🇬🇧 English:</strong> ${enAnswer}<br><strong>🇹🇦 Tamil:</strong> ${taAnswer}`
  } else if(selectedLanguage === 'en'){
    return `${enAnswer}`
  } else if(selectedLanguage === 'ta'){
    return `${taAnswer}`
  }
}
