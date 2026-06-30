const cells=document.querySelectorAll('.cell');
console.log(cells)
const message=document.querySelector('.message');
const res=document.querySelector('#Restart_game');

let currplayer='X';
let activegame=true;

let board=[               //for memory 
    '','','',
    '','','',
    '','',''
];

const winpattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [2,4,6],
    [0,4,8]
];

cells.forEach(function(cell, index){
    cell.addEventListener('click', function () {
        handleclick(cell, index);
    });
});

function handleclick(cell,index){
    if(!activegame || board[index]!='') return;
    board[index]=currplayer;
    cell.innerText=currplayer;

    //check winner
    if(checkwinner()){
    message.innerText=`PLayer ${currplayer} winss!!`
    activegame=false;
    return;
    }

    if(!board.includes('')){
        message.innerText=`It's a draw!`
        activegame=false;
        return;
    }

    //switch player
    currplayer=currplayer==='X' ? 'O' : 'X';
    message.innerText=`Player ${currplayer}'s turn`;

}
function checkwinner(){
    if(board[0]==board[1] && 
        board[1]==board[2] &&
        board[0]!=''){
            return true;
        }
    if(board[3]==board[4] && 
        board[4]==board[5] &&
        board[3]!=''){
            return true;
        }
    if(board[6]==board[7] && 
        board[7]==board[8] &&
        board[6]!=''){
            return true;
        }
    if(board[0]==board[3] && 
        board[3]==board[6] &&
        board[0]!=''){
            return true;
        }
    if(board[1]==board[4] && 
        board[4]==board[7] &&
        board[7]!=''){
            return true;
        }
    if(board[2]==board[5] && 
        board[5]==board[8] &&
        board[2]!=''){
            return true;
        }
    if(board[2]==board[4] && 
        board[4]==board[6] &&
        board[2]!=''){
            return true;
        }
    if(board[0]==board[4] && 
        board[4]==board[8] &&
        board[0]!=''){
            return true;
        }
    return false;
    
}
res.addEventListener('click',restartgame);
function restartgame(){
    currplayer='X';
    activegame=true;

    board=[               //for memory 
        '','','',
        '','','',
        '','',''
    ];

    cells.forEach(cell=>{
        cell.innerText=''
    });
    message.innerText=`Player ${currplayer}'s turn`
}
   

