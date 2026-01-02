const gameBoard = (() => {
    const board = Array(9).fill('');

    const getBoard = () => board;

    const addMarker = (marker, cell) => {
        //If the cell isn't empty then abort function
        if(board[cell] !== "") {
            console.log('This space is already taken')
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
    
    //adding printBoard to console to show a better visual representation in the console of current state
    const printBoard = () => {
        console.log(board[0], board[1], board[2]);
        console.log(board[3], board[4], board[5]);
        console.log(board[6], board[7], board[8]);
    }

    return {
        getBoard,
        addMarker,
        resetBoard,
        printBoard
    }
})();

const gameController = ((playerOneName = 'Player1', playerTwoName = 'Player2') => {
   

    //create players
    const player1 = { name: playerOneName, marker: 'X'};
    const player2 = { name: playerTwoName, marker: 'O'}
    //set current player
    let currentPlayer = player1;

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
            gameBoard.resetBoard();
            currentPlayer = player1;
            return;
        } else if(checkTie()) {
            gameBoard.resetBoard();
            currentPlayer = player1;
            return;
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
        checkTie
    }
})();

const displayController = (() => {
    let gameStarted = false;
    const gameDiv = document.querySelector('.game');
    const gameTitle = document.createElement('h1');
    const currentPlayerStatus = document.createElement('h2');
    const boardDiv = document.createElement('div');
    const winStatus = document.createElement('dialog');
    const winMessage = document.createElement('h1');
    const startBtn = document.createElement('button');

    const currentPlayer = gameController.getCurrentPlayer();

    gameDiv.appendChild(gameTitle);
    gameDiv.appendChild(startBtn);
    gameDiv.appendChild(winStatus);
    winStatus.appendChild(winMessage);



    currentPlayerStatus.classList.add('current-player');
    boardDiv.classList.add('game-board');
    startBtn.classList.add('start-btn');

    gameTitle.textContent = 'Tic Tac Toe';
    startBtn.textContent = 'Start Game'

    const updateBoard = () => {
        // Clear the game board div
        boardDiv.textContent = '';

        const board = gameBoard.getBoard();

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

    // Event Listener to listen for clicks on the board
    const handleBoardClick = (e) => {
        const selectedCell = e.target.dataset.index;

        //This covers if the place clicked is not an item of the array
        if(!selectedCell) return;
        
        gameController.playRound(selectedCell);
        updateBoard();
    }

    //Event listener to handle starting game
    const handleStartBtn = (e) => {
        gameStarted = true;
        gameDiv.removeChild(startBtn);
        gameDiv.appendChild(currentPlayerStatus);
        gameDiv.appendChild(boardDiv);
    }

    boardDiv.addEventListener('click', handleBoardClick);
    startBtn.addEventListener('click', handleStartBtn);

    // Initial Render
    updateBoard();
})();