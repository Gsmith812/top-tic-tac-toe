const gameBoard = (() => {
    const board = Array(9).fill('');

    const getBoard = () => board;

    const addMarker = (marker, cell) => {
        //If the cell isn't empty then abort function
        if(board[cell] !== "") {
            return false;
        }

        board[cell] = marker;
        return true;
    }

    const resetBoard = () => {
        for(let i = 0; i < board.length; i++){
            board[i] = '';
        }
    }

    return {
        getBoard,
        addMarker,
        resetBoard
    }
})();

const gameController = (() => {    

    let currentPlayer;

    const setPlayers = (playerOne = 'Player1', playerTwo = 'Player2') => {
        player1 = { name: playerOne, marker: 'X'};
        player2 = { name: playerTwo, marker: 'O'};
        currentPlayer = player1;
        return {
            currentPlayer
        }
    }

    setPlayers();

    

    const switchPlayerTurn = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    }

    const getCurrentPlayer = () => currentPlayer;

    const checkWin = (mark) => {
        const winConditions = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ]

        const board = gameBoard.getBoard();

        for(const condition of winConditions) {
            if(condition.every(index => board[index] === mark)) {
                return true
            }
        }

        return false;
    }

    const checkTie = () => {
        const board = gameBoard.getBoard();

        return board.every(cell =>  cell !== '');
    }

    const playRound = (cell) => {
        const addMark = gameBoard.addMarker(currentPlayer.marker, cell);
        if(checkWin(currentPlayer.marker)) {
            return 'Win';
        } else if(checkTie()) {
            return 'Tie';
        }
        if(addMark === true) {
            switchPlayerTurn();
        }

    }

    return {
        getCurrentPlayer,
        switchPlayerTurn,
        playRound,
        checkWin,
        checkTie,
        setPlayers
    }
})();

const displayController = () => {
    const gameDiv = document.querySelector('.game');
    const gameTitle = document.createElement('h1');
    const currentPlayerStatus = document.createElement('h2');
    const boardDiv = document.createElement('div');
    const winStatus = document.createElement('dialog');
    const winMessage = document.createElement('h1');
    const dialogClose = document.createElement('button');
    const startBtn = document.createElement('button');
    const labelPlayerOne = document.createElement('label');
    const labelPlayerTwo = document.createElement('label');
    const playerOneName = document.createElement('input');
    const playerTwoName = document.createElement('input');


    gameDiv.appendChild(gameTitle);
    gameDiv.appendChild(labelPlayerOne);
    gameDiv.appendChild(playerOneName);
    gameDiv.appendChild(labelPlayerTwo);
    gameDiv.appendChild(playerTwoName);
    gameDiv.appendChild(startBtn);
    gameDiv.appendChild(winStatus);
    winStatus.appendChild(dialogClose);
    winStatus.appendChild(winMessage);

    currentPlayerStatus.classList.add('current-player');
    boardDiv.classList.add('game-board');
    startBtn.classList.add('start-btn');
    dialogClose.classList.add('dialog-close');
    playerOneName.classList.add('player-name');

    gameTitle.textContent = 'Tic Tac Toe';
    startBtn.textContent = 'Start Game'
    dialogClose.textContent = 'X'
    labelPlayerOne.textContent = 'Player 1 Name';
    labelPlayerTwo.textContent = 'Player 2 Name';

    const updateBoard = () => {
        // Clear the game board div
        boardDiv.textContent = '';

        const board = gameBoard.getBoard();
        let currentPlayer = gameController.getCurrentPlayer();

        currentPlayerStatus.textContent  = `It's ${currentPlayer.name}'s Turn`

        // Create Board cell elements
        board.forEach((cell, index) => {
            const cellButton = document.createElement('button');

            cellButton.classList.add('cell');
            cellButton.dataset.index = index;
            cellButton.textContent = `${cell}`
            boardDiv.appendChild(cellButton);
        })
    }

    const handleWinorTie = (result) => {
        let currentPlayer = gameController.getCurrentPlayer();

        if(result === 'Tie') {
            winStatus.showModal();
            winMessage.textContent = `It's a tie!`
        } else if (result === 'Win'){
            winStatus.showModal();
            winMessage.textContent = `${currentPlayer.name} has won!`
        }

        if(currentPlayer.name !== 'Player1') {
            gameController.switchPlayerTurn();
        }
    }

    // Event Listener to listen for clicks on the board
    const handleBoardClick = (e) => {
        const selectedCell = e.target.dataset.index;

        //This covers if the place clicked is not an item of the array
        if(!selectedCell) return;
        
        let result = gameController.playRound(selectedCell);
        if(result !== undefined){
            handleWinorTie(result);
        }
        updateBoard();
    }

    //Event listener to handle starting game
    const handleStartBtn = (e) => {
        gameController.setPlayers(playerOneName.value || 'Player 1', playerTwoName.value || 'Player 2');
        gameDiv.removeChild(startBtn);
        gameDiv.removeChild(playerOneName);
        gameDiv.removeChild(playerTwoName);
        gameDiv.removeChild(labelPlayerOne);
        gameDiv.removeChild(labelPlayerTwo);
        gameDiv.appendChild(currentPlayerStatus);
        gameDiv.appendChild(boardDiv);
        updateBoard();
    }

    const handleDialogClose = (e) => {
        winStatus.close();
        gameBoard.resetBoard();
        updateBoard();
    }

    boardDiv.addEventListener('click', handleBoardClick);
    startBtn.addEventListener('click', handleStartBtn);
    dialogClose.addEventListener('click', handleDialogClose)

    // Initial Render
    updateBoard();
}

displayController();