

const grid = document.querySelector('.grid');

const characters = [
  '0', '0L',
  '1', '1L',
  '2', '2L',
  '3', '3L',
  '4', '4L',
  '5', '5L',
  '6', '6L',
  '7', '7L',
  '8', '8L',
  '9', '9L'
];

const createElement = (tag, className) => {
  const element = document.createElement(tag);
  element.className = className;
  return element;
};

let firstCard = '';
let secondCard = '';

// Remove o 'L' final para agrupar '2' e '2L' no mesmo par
const getPairKey = (character) => character.replace(/L$/i, '');

const checkCards = () => {
  const firstCharacter = firstCard.getAttribute('data-character');
  const secondCharacter = secondCard.getAttribute('data-character');

  if (firstCharacter === secondCharacter) {
    firstCard.firstChild.classList.add('disabled-card');
    secondCard.firstChild.classList.add('disabled-card');

    // Resetar as cartas selecionadas para permitir os próximos pares
    firstCard = '';
    secondCard = '';
  } else {
    setTimeout(() => {
      firstCard.classList.remove('reveal-card');
      secondCard.classList.remove('reveal-card');

      firstCard = '';
      secondCard = '';
    }, 1000);
  }
};

const revealCard = ({ target }) => {
  const card = target.parentNode;

  // Evita clicar em carta já virada ou se já houver 2 cartas em verificação
  if (!card.classList.contains('card') || card.classList.contains('reveal-card') || secondCard !== '') {
    return;
  }

  if (firstCard === '') {
    card.classList.add('reveal-card');
    firstCard = card;
  } else if (secondCard === '') {
    card.classList.add('reveal-card');
    secondCard = card;

    checkCards();
  }
};

const createCard = (character) => {
  const card = createElement('div', 'card');
  const front = createElement('div', 'face front');
  const back = createElement('div', 'face back');

  // A imagem continua usando '2.png' ou '2L.png'
  front.style.backgroundImage = `url('../img/${character}.png')`;

  card.appendChild(front);
  card.appendChild(back);

  card.addEventListener('click', revealCard);

  // O atributo guarda apenas a chave do par ('2' para '2' e '2L')
  card.setAttribute('data-character', getPairKey(character));

  return card;
};

const loadGame = () => {
  const shuffledArray = [...characters].sort(() => Math.random() - 0.5);

  shuffledArray.forEach((character) => {
    const card = createCard(character);
    grid.appendChild(card);
  });
};

loadGame();