const canvas=document.querySelector('#gamecanvas');
const ctx=canvas.getContext('2d');
const scoretrack=document.querySelector('#score');
const message=document.querySelector('.message');
const res=document.querySelector('#restart_it');

const box=20;
const rows= canvas.height/box;
const cols= canvas.width/box;

//snake
let snake=[
    {x:10,y:10}
];

let food={
    x: Math.floor(Math.random()* (canvas.width/box)),
    y: Math.floor(Math.random()* (canvas.height/box))
};

let direction="RIGHT";
let score=0

let activegame=false
let gameloop=null

function drawsnake(){
    snake.forEach(function(e,index){
        if(index===0){
             ctx.fillStyle="#000000ff"
        }else{
            // ctx.strokeStyle = "#0a0a0a";
            ctx.fillStyle="green"
        }

        ctx.fillRect(
            e.x*box,
            e.y*box,
            box,box
        );
    });
}

function drawfood(){
    ctx.fillStyle="crimson"
    ctx.fillRect(
        food.x*box,
        food.y*box,
        box,box
    );
}

function clearcanvas(){
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

function checkcoll(head){
    for(let i=1;i<snake.length;i++){
        if(head.x===snake[i].x && head.y===snake[i].y){
            return true;
        }
       
    }
    return false;
}

function movesnake(){
    let head={
        x: snake[0].x,
        y: snake[0].y
    };
    if(direction==="RIGHT") head.x++;
    if(direction==="LEFT") head.x--;
    if(direction==="UP") head.y--;
    if(direction==="DOWN") head.y++;

    //wall
    if(head.x<0 || head.y<0 || head.x>=canvas.width/box || head.y>=canvas.height/box){
        gameover();
        return;
    }
    //self
    if(checkcoll(head)){
        gameover()
        return
    }
    //
    snake.unshift(head);
    if(head.x===food.x && head.y===food.y){
        score++;
        scoretrack.innerText=`Score: ${score}`;
        food = {

            x: Math.floor(Math.random() * (canvas.width / box)),
            y: Math.floor(Math.random() * (canvas.height / box))

        };

    }else{
        snake.pop();
    }

}

function drawgame(){
    clearcanvas();
    drawfood();
    drawsnake();
    
}
function updategame(){
    console.log('tick')
    movesnake();
    drawgame()
}
function gameover(){
    clearInterval(gameloop);
    activegame=false;
    gameloop=null;
    message.innerText='Game Over! Press Restart to play again!'
}

document.addEventListener('keydown',function(e){
    if (["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)) {
        e.preventDefault();
    }
    if(e.code==='Space' && !activegame){
        activegame=true;
        message.innerText='';
        gameloop = setInterval(() => {
             updategame();
        }, 120);
        return
    }
    //direction
    if (e.key === "ArrowUp" && direction !== "DOWN")
        direction = "UP";

    if (e.key === "ArrowDown" && direction !== "UP")
        direction = "DOWN";

    if (e.key === "ArrowLeft" && direction !== "RIGHT")
        direction = "LEFT";

    if (e.key === "ArrowRight" && direction !== "LEFT")
        direction = "RIGHT";
});

res.addEventListener('click', restartgame)
function restartgame(){
    clearInterval(gameloop)
    snake = [
        { x: 10, y: 10 }
    ];
    direction='RIGHT';
    score=0;
    scoretrack.innerText="Score: 0"
    food={
     x: Math.floor(Math.random()* (canvas.width/box)),
     y: Math.floor(Math.random()* (canvas.height/box))
    };
    clearcanvas();

    drawfood();

    drawsnake();

    activegame = false;

    gameloop = null;

    message.innerText = "Press Space to Start!";
}

drawfood();
drawsnake();
