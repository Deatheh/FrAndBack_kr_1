const express = require('express');
const app = express();
const port = 3000;
let products = [
    {id: 1, name: 'Ложка. Стальная.', cost: 500},
    {id: 2, name: 'Вилка. Серебрянная.', cost: 18000},
    {id: 3, name: 'Нож. Кухонный. Стальной', cost: 700},
]


app.use(express.json());

app.post('/products', (req, res) => {
    const { name, cost } = req.body;
    const newProducts = {
        id: products[products.length - 1].id + 1,
        name,
        cost
    };
    products.push(newProducts);
    res.status(201).json(newProducts.id);
});

app.get('/products', (req, res) => {
    res.send(JSON.stringify(products));
});
app.get('/products/:id', (req, res) => {
    let product = products.find(p => p.id == req.params.id);
    res.send(JSON.stringify(product));
});

app.patch('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    const { name, cost } = req.body;
    if (name !== undefined) product.name = name;
    if (cost !== undefined) product.cost = cost;
    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    products = products.filter(p => p.id != req.params.id);
    res.send('Ok');
});

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});