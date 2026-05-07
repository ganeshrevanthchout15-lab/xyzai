const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {

    try {

        const response = await axios.post(
            "http://127.0.0.1:11434/api/generate",
            {
                model: "gemma:2b",
                prompt: req.body.message,
                stream: false
            }
        );

        res.json({
            reply: response.data.response
        });

    } catch (err) {

        console.log(err.message);

        res.status(500).json({
            error: err.message
        });

    }

});

app.listen(3000, () => {
    console.log("AI server running on port 3000");
});