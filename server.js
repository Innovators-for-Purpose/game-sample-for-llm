const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(__dirname));

app.post("/move", (req, res) => {

    const state = req.body;

    console.log("STATE:", state);

    const head = state.snake[0];
    const food = state.food;

    let move = "right";

    if (food[0] > head[0]) move = "right";
    else if (food[0] < head[0]) move = "left";
    else if (food[1] > head[1]) move = "down";
    else if (food[1] < head[1]) move = "up";

    console.log("AI MOVE:", move);

    res.json({ move });

});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});