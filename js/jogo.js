

const grid = document.querySelector('.grid');

const characters = [
'0',
'1',
'2',
'3',
'4',
'5',
'6',
'7',
'8',
'9',
];

const characters2 = [
'0L',
'1L',
'2L',
'3L',
'4L',
'5L',
'6L',
'7L',
'8L',
'9L'
];

const createElement = (tag, className) => {
    const element = document.createElement(tag);
    element.className = className;
    return element;
}

const revealCard = ({ target }) => {

    if (target.parentNode.className.includes('reveal-card')) {
        return;
    }   

    target.parentNode.classList.add('reveal-card');
    }

const createCard = (character) => {
    const card = createElement('div', 'card');
    const front = createElement('div', 'face front');
    const back = createElement('div', 'face back');

    front.style.backgroundImage = `url('../img/${character}.png')`;
    
    card.appendChild(front);
    card.appendChild(back);

    card.addEventListener('click', () => {
        card.classList.toggle('reveal-card');
    });

    return card;

}

const loadGame = () => {
    const duplicateCharacters = [...characters2, ...characters];

    const shuffledArray = duplicateCharacters.sort( () => Math.random() - 0.5);



    shuffledArray.forEach((character) => {
        const card = createCard(character);
        grid.appendChild(card);

    });

}

loadGame();