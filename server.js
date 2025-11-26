const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Grocery Comparator Backend Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

app.post("/compare", async (req, res) => {
    const { items } = req.body;

    // Temporary dummy prices (we will replace later)
    const bigBasketPrices = {};
    const jioMartPrices = {};
    const amazonFreshPrices = {};

    items.forEach(item => {
        bigBasketPrices[item] = Math.floor(Math.random() * 100) + 20;
        jioMartPrices[item] = Math.floor(Math.random() * 100) + 20;
        amazonFreshPrices[item] = Math.floor(Math.random() * 100) + 20;
    });

    res.json({
        bigBasket: bigBasketPrices,
        jioMart: jioMartPrices,
        amazonFresh: amazonFreshPrices
    });
});
