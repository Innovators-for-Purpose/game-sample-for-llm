const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gridSize = 20;
const tileSize = 20;

let snake = [
    {x: 10, y: 8},
    {x: 9, y: 8},
    {x: 8, y: 8}
];

let direction = "right";

let food = {
    x: 15,
    y: 12
};

let score = 0;
let tick = 0;

let aiMoveDisplay = document.getElementById("aiMove");

function drawGame(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    // draw snake
    ctx.fillStyle = "green";

    snake.forEach(segment => {
        ctx.fillRect(
            segment.x * tileSize,
            segment.y * tileSize,
            tileSize,
            tileSize
        );
    });

    // draw food
    ctx.fillStyle = "red";
    ctx.fillRect(
        food.x * tileSize,
        food.y * tileSize,
        tileSize,
        tileSize
    );
}

function updateSnake(){

    const head = {...snake[0]};

    if(direction === "right") head.x++;
    if(direction === "left") head.x--;
    if(direction === "up") head.y--;
    if(direction === "down") head.y++;

    snake.unshift(head);

    // food collision
    if(head.x === food.x && head.y === food.y){

        score++;

        food = {
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize)
        };

    } else {

        snake.pop();
    }
}

function getGameState(){

    return {
        snake: snake.map(s => [s.x, s.y]),
        direction: direction,
        food: [food.x, food.y],
        score: score,
        tick: tick
    };
}

async function getLLMMove(state){

    const response = await fetch("http://localhost:3000/move", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(state)
    });

    const data = await response.json();

    return data.move;
}

function changeDirection(move){

    const opposite = {
        up: "down",
        down: "up",
        left: "right",
        right: "left"
    };

    if(move !== opposite[direction]){
        direction = move;
    }
}

async function gameTick(){

    tick++;

    const state = getGameState();

    const move = await getLLMMove(state);

    aiMoveDisplay.innerText = move;

    changeDirection(move);

    updateSnake();

    drawGame();
}

setInterval(gameTick, 500);