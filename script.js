const boardEl = document.getElementById('board');
const movesEl = document.getElementById('moves');
const matchesEl = document.getElementById('matches');
const restartBtn = document.getElementById('restart');
const sizeSelect = document.getElementById('size-select');
const winOverlay = document.getElementById('win');
const finalStats = document.getElementById('final-stats');
const playAgain = document.getElementById('play-again');

let firstCard = null;
let secondCard = null;
let lock = false;
let moves = 0;
let matches = 0;
let totalPairs = 8;

const SYMBOLS = ['🐶','🐱','🦊','🐻','🐼','🐨','🐵','🐸','🦁','🐯','🦄','🐙','🐢','🐝','🦋','🐞','🌟','🍀','🍎','🍇'];

function shuffle(array){
  for(let i=array.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[array[i],array[j]]=[array[j],array[i]]
  }
}

function buildDeck(pairs){
  const chosen = SYMBOLS.slice(0,pairs);
  const deck = [...chosen,...chosen];
  shuffle(deck);
  return deck;
}

function createCard(symbol, idx){
  const card = document.createElement('button');
  card.className='card';
  card.dataset.symbol=symbol;
  card.dataset.index=idx;
  card.innerHTML = `
    <div class="card-inner">
      <div class="card-face card-front">❓</div>
      <div class="card-face card-back">${symbol}</div>
    </div>`;
  card.addEventListener('click',()=>onCardClick(card));
  return card;
}

function render(pairs){
  boardEl.innerHTML='';
  moves=0;matches=0;firstCard=null;secondCard=null;lock=false;
  movesEl.textContent=`Moves: ${moves}`;
  matchesEl.textContent=`Matches: ${matches}`;
  totalPairs = pairs;
  const deck = buildDeck(pairs);
  boardEl.classList.remove('grid-4','grid-6');
  boardEl.classList.add(pairs===8?'grid-4':'grid-6');
  deck.forEach((s,i)=>boardEl.appendChild(createCard(s,i)));
}

function onCardClick(card){
  if(lock) return;
  if(card.classList.contains('flipped')) return;
  card.classList.add('flipped');
  if(!firstCard){ firstCard = card; return; }
  secondCard = card;
  lock = true;
  moves++;
  movesEl.textContent=`Moves: ${moves}`;
  checkMatch();
}

function checkMatch(){
  if(firstCard.dataset.symbol === secondCard.dataset.symbol){
    firstCard.disabled = true;
    secondCard.disabled = true;
    matches++;
    matchesEl.textContent=`Matches: ${matches}`;
    resetTurn();
    if(matches===totalPairs) win();
  } else {
    setTimeout(()=>{
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      resetTurn();
    },800);
  }
}

function resetTurn(){ firstCard=null; secondCard=null; lock=false; }

function win(){
  finalStats.textContent = `You matched ${totalPairs} pairs in ${moves} moves.`;
  winOverlay.classList.remove('hidden');
}

restartBtn.addEventListener('click',()=>render(sizeSelect.value==='4'?8:18));
playAgain.addEventListener('click',()=>{ winOverlay.classList.add('hidden'); render(sizeSelect.value==='4'?8:18); });

// init
render(8);
