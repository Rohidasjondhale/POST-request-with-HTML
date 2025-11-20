const express = require('express');
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get("/api/products", (req, res) => {
    res.sendFile(path.join(__dirname, "VIEW", "products.html"));
});

app.post("/api/products", (req, res) => {
    console.log("Product received:", req.body);
    res.send(req.body);  
});

app.use((req, res) => {
    res.status(404).send("Not Found");
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
