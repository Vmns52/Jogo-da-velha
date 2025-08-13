const player1 = document.querySelector('.player1');
const player2 = document.querySelector('.player2');
let turn = `${player1.textContent}`;
playerName();
function playerName () {
    let player1Name = prompt('Digite o nome do jogador 1:');
    let player2Name = prompt('Digite o nome do jogador 2:');
    
    player1.classList.add('active');
    player1.textContent = player1Name;
    player2.textContent = player2Name;
    if (player1.textContent !== '' && player2.textContent !== '') {
        alert(`O jogo já começou! vez do jogador ${player1.textContent}`);
        return;
    }
}

function checkWinner() {
    const cells = document.querySelectorAll('.cell');
    const winningCombinations = [
        [0, 1, 2], // Linha 1
        [3, 4, 5], // Linha 2
        [6, 7, 8], // Linha 3
        [0, 3, 6], // Coluna 1
        [1, 4, 7], // Coluna 2
        [2, 5, 8], // Coluna 3
        [0, 4, 8], // Diagonal principal
        [2, 4, 6]  // Diagonal secundária
    ];
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (cells[a].classList.contains('x') && cells[b].classList.contains('x') && cells[c].classList.contains('x')) {
            alert(`O jogador ${player1.textContent} venceu!`);
            cells[a].classList.add('winner');
            cells[b].classList.add('winner');
            cells[c].classList.add('winner');
            return;
        }
        if (cells[a].classList.contains('o') && cells[b].classList.contains('o') && cells[c].classList.contains('o')) {
            alert(`O jogador ${player2.textContent} venceu!`);
            cells[a].classList.add('winner');
            cells[b].classList.add('winner');   
            cells[c].classList.add('winner');
            return;
        }
    }
}


function playerTurn(ev) {
    let cell = ev.target;

    if(turn === `${player2.textContent}`) {
            cell.classList.add('o');
            cell.textContent = 'O';
            turn = `${player1.textContent}`;
            player1.classList.add('active');
            player2.classList.remove('active');
        } else {
            cell.classList.add('x');
            cell.textContent = 'X';
            turn = `${player2.textContent}`;
            player2.classList.add('active');
            player1.classList.remove('active');
        }
};

document.querySelectorAll('.cell').forEach(cell => {
   
    // Adiciona um evento de clique a cada célula
    cell.addEventListener('click', function(ev) {
        cell = ev.target;
        // Verifica se a célula já foi preenchida
        if (cell.classList.contains('x') || cell.classList.contains('o')) {
            alert('Essa célula já foi preenchida!');
            return;
        }
        if (player1.textContent === '' || player2.textContent === '') {
        alert('Por favor, preencha os nomes dos jogadores antes de jogar!');
        return playerName();
    }
        // Preenche a célula com o símbolo do jogador atual
        
        playerTurn(ev);
        // Verifica se há um vencedor
        checkWinner();
    

    });
});
document.querySelector('.restart-button').addEventListener('click', resetGame);
function resetGame() {
    document.querySelectorAll('.cell').forEach(cell => {
        cell.classList.remove('x', 'o');
        cell.textContent = '';
        cell.classList.remove('winner');
    });
    player1.textContent = '';
    player2.textContent = '';
    player1.classList.add('active');
    player2.classList.remove('active');
    turn = `${player1.textContent}`;
    playerName();
}
