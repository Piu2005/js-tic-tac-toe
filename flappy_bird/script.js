const canvas=document.querySelector('#gamecanvas');
const ctx=canvas.getContext('2d');
const scoretrack=document.querySelector('#score');
const message=document.querySelector('.message');
const res=document.querySelector('#restart');
const instruction=document.querySelector('.inst');
const classicBtn = document.querySelector('#classic-btn');
const neonBtn = document.querySelector('#neon-btn');

let score=0;
let pipes=[];
let activegame=false;
let gameloop=null;
const gap=150;
const pipewidth=60;
let pipeinterval=null;


const bird={
    x: 100,
    y: 200,
    height: 25,
    width: 25,
    velocity:0,
    gravity:0.5,
    jump: -8
};

function drawbird(){
    if(document.body.classList.contains("neon")){
        ctx.fillStyle="#FF00FF";
    }else{
        ctx.fillStyle="gold"
    }
    ctx.fillRect(
        bird.x,
        bird.y,
        bird.width,
        bird.height
    );
}

function drawpipe(){
    pipes.forEach(pipe=>{
        if(document.body.classList.contains('neon')){
            ctx.fillStyle="#8A2BE2";
        }else{
            ctx.fillStyle='green';
        }
        ctx.fillRect(
            pipe.x,
            0,                          //for top pipe y=0 since it will be touching the top of canvas
            pipe.width,
            pipe.top
        );
        ctx.fillRect(
            pipe.x,
            pipe.bottomY,              //for bottom pipe we will start after the pipe top plus the gap between       
            pipe.width,
            canvas.height-(pipe.bottomY)
        );
    })
}
function createpipe(){
    const topHeight=Math.random()*250+50;
    pipes.push({
        x: canvas.width,
        width:pipewidth,
        
        top:topHeight,

        bottomY:topHeight+gap,
        scored: false
    });
}

function updatePipe(){
    pipes.forEach(pipe=>{
        pipe.x-=3;      //basically they will move to the left
        if(!pipe.scored && pipe.x+pipe.width<bird.x){
            score++;
            pipe.scored=true;
            scoretrack.innerText=`Score: ${score}`;
        }
    });
    pipes=pipes.filter(pipe=>pipe.x+pipe.width>0)

}

function checkcollision(){
    //ground
    if(bird.y<0 || bird.y+bird.height>canvas.height){
        gameover();
    }
    //for pipes
    pipes.forEach(pipe=>{
        if(bird.x+bird.width>pipe.x && bird.x<pipe.x+pipe.width && (bird.y<pipe.top || bird.y+bird.height>pipe.bottomY)){
            gameover();
        }
    });
}

function clearcanvas(){
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

function updateBird(){
    bird.velocity+=bird.gravity;
    bird.y+=bird.velocity;
}

function drawgame() {

    if (document.body.classList.contains("neon")) {
        ctx.fillStyle = "#081420";     // dark navy
    } else {
        ctx.fillStyle = "#87CEEB";     // sky blue
    }

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawbird();
    drawpipe();
}

function startGame(){
    if(activegame) return;
    activegame=true;
    score=0;
    scoretrack.innerText='Score: 0';

    bird.y=200;
    bird.velocity=0;
    res.disabled=false;
    pipes=[];
    message.innerText=" ";
    
    createpipe();
    gameloop = setInterval(updategame, 20);
    pipeinterval = setInterval(createpipe, 2000);
    
}

function updategame(){
    updateBird();
    updatePipe();
    checkcollision();

    drawgame();
}

function gameover(){
    clearInterval(gameloop);
    clearInterval(pipeinterval);

    gameloop=null;
    pipeinterval=null;

    activegame=false;
    message.innerText="Game Over!! Press Restart to Play Again!"
}
res.addEventListener("click",restartgame);
function restartgame(){
    clearInterval(gameloop);
    clearInterval(pipeinterval);
    gameloop=null;
    pipeinterval=null;
    activegame=false;

    startGame();
}

document.addEventListener('keydown', (e)=>{
    if(e.code==='Space'){
        e.preventDefault();
        if(!activegame){
            startGame();

        }
        bird.velocity=bird.jump;
    }
})

classicBtn.addEventListener("click",()=>{
    document.body.classList.remove("neon");
    classicBtn.classList.add("active");
    neonBtn.classList.remove("active");
});
neonBtn.addEventListener("click",()=>{
    document.body.classList.add("neon");
    neonBtn.classList.add("active");
    classicBtn.classList.remove("active");
});

drawgame();