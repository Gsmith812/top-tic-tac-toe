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
    console.log(currentPlayer);

    const switchPlayerTurn = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    }

    const getCurrentPlayer = () => currentPlayer;

    const printNewRound = () => {
        gameBoard.printBoard()
        console.log(`It's ${currentPlayer.name}'s turn.`)
    }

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
            console.log(`Congratulations! ${currentPlayer.name} has won!`);
            gameBoard.resetBoard();
            currentPlayer = player1;
            return;
        } else if(checkTie()) {
            console.log(`It's a tie!`);
            gameBoard.resetBoard();
            currentPlayer = player1;
            return;
        }
        if(addMark === true) {
            switchPlayerTurn();
            printNewRound();
        }

    }

    return {
        getCurrentPlayer,
        switchPlayerTurn,
        printNewRound,
        playRound
    }
})();