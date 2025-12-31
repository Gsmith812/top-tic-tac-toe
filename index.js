const gameBoard = (() => {
    const board = Array(9).fill('');

    const getBoard = () => board;

    const addMarker = (marker, cell) => {
        //If the cell isn't empty then abort function
        if(board[cell] !== "") {
            console.log('This space is already taken')
            return;
        }

        board[cell] = marker;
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