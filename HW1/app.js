const express = require('express');
const app = express();
app.use(express.json());
let html;
const PORT = 3000;

const middleware1=(req, res, next) => {
     html="<h1>Hello1</h1>";
    next();
};

const middleware2=(req, res, next) => {
   html+="<h2>Hello2</h2>";
    next();
};

app.use([middleware1,middleware2]);

app.get("/kuku", (req, res) => {
    res.send(html+"<p> kuku </p>");
});
app.get("/users", (req, res) => {
    res.send(html+"<p>users</p>");
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
