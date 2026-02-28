const express = require('express');
const { nanoid } = require('nanoid');

// Подключаем Swagger
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = 3000;
const cors = require("cors");

let pies = [
    { id: nanoid(6), name: 'Британский пирог', category: 'Сытные пироги на песочном тесте', description: 'начинка (филе индейки, томаты свежие, кабачки свежие, сыр с голубой плесенью, лук репчатый, морковь, растительное масло, соль, перец черный молотый, сыр российский, сыр моцарелла, сливки 22%, молоко 3.2%, ) тесто: (мука пшеничная высшего сорта, масло сливочное 82,5%, яйцо куриное, сахар, соль, сода, уксус)', price: 1450, cnt: 15, rating: 7.7, src: "https://optim.tildacdn.biz/stor3364-3239-4565-b736-643263313065/-/format/webp/68241624.webp" },
    { id: nanoid(6), name: 'Мюнхенский пирог', category: 'Сытные пироги на песочном тесте', description: 'начинка (картофель, колбаски охотничьи, маслины, томаты), тесто (масло сливочное, мука пшеничная, яйцо куриное, сахар белый, соль, уксус, (сода пищевая)), соус (сливки животные, яйцо куриное, сыр), лук зеленый.', price: 1361, cnt: 25, rating: 8.4, src: "https://optim.tildacdn.biz/stor3930-6636-4535-b562-366239383430/-/format/webp/92203336.png.webp" },
    { id: nanoid(6), name: 'Австрийский штрудель', category: 'Сладкие пироги на песочном тесте', description: 'начинка (яблоки, масло сливочное, сахар белый, изюм, орех грецкий, корица, брусника/клюква), фирменное тесто (масло сливочное, мука пшеничная, яйцо куриное, сахар белый, соль, уксус, (сода пищевая)).', price: 1173, cnt: 13, rating: 7.9, src: "https://optim.tildacdn.biz/tild3262-3661-4663-b238-396630336639/-/format/webp/austrian_strudel.jpg.webp" },
    { id: nanoid(6), name: 'Техасский пирог', category: 'Сладкие пироги на песочном тесте', description: 'начинка (орех пекан, орех грецкий, сахар белый, яйцо куриное, мед, кардамон, корица, коньяк, лимонный сок, корица), тесто (масло сливочное, мука пшеничная, яйцо куриное, сахар белый, соль, уксус, (сода пищевая)).', price: 1642, cnt: 18, rating: 7.8, src: "https://optim.tildacdn.biz/tild3561-6562-4664-b363-346532666138/-/format/webp/Tehasskiy_templ_Sta.jpg.webp" },
    { id: nanoid(6), name: 'Афинский пирог', category: 'Сладкие пироги на песочном тесте', description: 'Начинка: груша свежая натуральная, крахмал картофельный, имбирь молотый, мед цветочный, корица молотая, Тесто: мука пшеничная высшего сорта, масло сливочное 82,5%, яйцо куриное, сахар, соль, сода, уксус', price: 1233, cnt: 30, rating: 6.8, src: "https://optim.tildacdn.biz/stor3538-3637-4337-a636-346364623732/-/format/webp/37470432.png.webp" },
    { id: nanoid(6), name: 'Тверской накрёпок', category: 'Русские сытные пироги', description: 'Состав: тесто слоено-дрожжевое, лосось, лук репчатый, масло растительное, сыр сливочный, укроп, соль, перец черный молотый, яйцо куриное, вода, мука высший сорт', price: 3068, cnt: 14, rating: 8.7, src: "https://optim.tildacdn.biz/tild6533-6263-4561-b961-636139326437/-/format/webp/rus_salmon_m.jpg.webp" },
    { id: nanoid(6), name: 'Московская кулебяка', category: 'Русские сытные пироги', description: 'Состав: тесто слоено-дрожжевое, говядина отварная, свинина отварная, яйцо куриное, лук репчатый, морковь, соль, перец черный молотый, сметанный соус, петрушка, яйцо куриное, вода, мука высший сорт', price: 2241, cnt: 15, rating: 8.4, src: "https://optim.tildacdn.biz/tild3231-6137-4132-a536-323938643235/-/format/webp/rus_meatpie_m.jpg.webp" },
    { id: nanoid(6), name: 'Владимирский ряженец', category: 'Русские сытные пироги', description: 'Состав: тесто слоено-дрожжевое, куриная грудка, шампиньоны свежие, лук репчатый, масло растительное, морковь, соль, перец черный молотый, сметана, укроп, яйцо куриное, вода, мука высший сорт', price: 2056, cnt: 8, rating: 8.8, src: "https://optim.tildacdn.biz/tild6463-6536-4265-b066-323361343836/-/format/webp/rus_mushchicken_m.jpg.webp" },
    { id: nanoid(6), name: 'Карельский ягодник', category: 'Русские сладкие пироги', description: 'Состав: тесто слоено-дрожжевое, клюква натуральная, смородина черная натуральная, вишня натуральная, малина натуральная, сахар, яйцо куриное, вода, мука высший сорт', price: 1888, cnt: 9, rating: 8.5, src: "https://optim.tildacdn.biz/tild6636-6133-4431-b534-646338373664/-/format/webp/rus_cherry_m.jpg.webp" },
    { id: nanoid(6), name: 'Брянский яблочник', category: 'Русские сладкие пироги', description: 'Состав: тесто слоено-дрожжевое, яблоко свежее, сахар, клюква натуральная, яйцо куриное, вода, мука высший сорт', price: 1886, cnt: 15, rating: 9.1, src: "https://optim.tildacdn.biz/tild3266-3666-4537-b061-363035636231/-/format/webp/rus_cowberry_m.jpg.webp" },
];

app.use(cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

// Middleware для парсинга JSON
app.use(express.json());

// Middleware для логирования запросов
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
        if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
            console.log('Body:', req.body);
        }
    });
    next();
});

// Swagger definition
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API управления пирогами',
            version: '1.0.0',
            description: 'Простое API для управления пирогами',
        },
        servers: [
            {
                url: `http://localhost:${port}`,
                description: 'Локальный сервер',
            },
        ],
    },
    apis: ['./app.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Подключаем Swagger UI по адресу /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * components:
 *   schemas:
 *     Pie:
 *       type: object
 *       required:
 *         - name
 *         - category
 *         - description
 *         - price
 *         - cnt
 *         - rating
 *         - src
 *       properties:
 *         id:
 *           type: string
 *           description: Автоматически сгенерированный уникальный ID пирога
 *         name:
 *           type: string
 *           description: Название пирога
 *         category:
 *           type: string
 *           description: Категория пирога
 *         description:
 *           type: string
 *           description: Описание пирога с составом
 *         price:
 *           type: number
 *           description: Цена пирога
 *         cnt:
 *           type: integer
 *           description: Количество в наличии
 *         rating:
 *           type: number
 *           description: Рейтинг пирога
 *         src:
 *           type: string
 *           description: URL изображения пирога
 *       example:
 *         id: "abc123"
 *         name: "Британский пирог"
 *         category: "Сытные пироги на песочном тесте"
 *         description: "начинка (филе индейки, томаты свежие, кабачки свежие...)"
 *         price: 1450
 *         cnt: 15
 *         rating: 7.7
 *         src: "https://example.com/image.webp"
 */

// Функция-помощник для получения пирога из списка
function findPieOr404(id, res) {
    const pie = pies.find(p => p.id == id);
    if (!pie) {
        res.status(404).json({ error: "Pie not found" });
        return null;
    }
    return pie;
}

/**
 * @swagger
 * /api/pies:
 *   post:
 *     summary: Создает новый пирог
 *     tags: [Pies]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - description
 *               - price
 *               - cnt
 *               - rating
 *               - src
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               cnt:
 *                 type: integer
 *               rating:
 *                 type: number
 *               src:
 *                 type: string
 *     responses:
 *       201:
 *         description: Пирог успешно создан
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pie'
 *       400:
 *         description: Ошибка в теле запроса
 */
app.post("/api/pies", (req, res) => {
    const { name, category, description, price, cnt, rating, src } = req.body;
    const newPie = {
        id: nanoid(6),
        name: name.trim(),
        category: category.trim(),
        description: description.trim(),
        price: Number(price),
        cnt: Number(cnt),
        rating: Number(rating),
        src: src,
    };
    pies.push(newPie);
    res.status(201).json(newPie);
});

/**
 * @swagger
 * /api/pies:
 *   get:
 *     summary: Возвращает список всех пирогов
 *     tags: [Pies]
 *     responses:
 *       200:
 *         description: Список пирогов
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Pie'
 */
app.get("/api/pies", (req, res) => {
    res.json(pies);
});

/**
 * @swagger
 * /api/pies/{id}:
 *   get:
 *     summary: Получает пирог по ID
 *     tags: [Pies]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID пирога
 *     responses:
 *       200:
 *         description: Данные пирога
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pie'
 *       404:
 *         description: Пирог не найден
 */
app.get("/api/pies/:id", (req, res) => {
    const id = req.params.id;
    const pie = findPieOr404(id, res);
    if (!pie) return;
    res.json(pie);
});

/**
 * @swagger
 * /api/pies/{id}:
 *   patch:
 *     summary: Обновляет данные пирога
 *     tags: [Pies]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID пирога
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               cnt:
 *                 type: integer
 *               rating:
 *                 type: number
 *               src:
 *                 type: string
 *     responses:
 *       200:
 *         description: Обновленные данные пирога
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pie'
 *       400:
 *         description: Нет полей для обновления
 *       404:
 *         description: Пирог не найден
 */
app.patch("/api/pies/:id", (req, res) => {
    const id = req.params.id;
    const pie = findPieOr404(id, res);
    if (!pie) return;

    if (req.body?.name === undefined && req.body?.category === undefined && req.body?.description === undefined
        && req.body?.price === undefined && req.body?.cnt === undefined && req.body?.rating === undefined
        && req.body?.src === undefined) {
        return res.status(400).json({
            error: "Nothing to update",
        });
    }

    const { name, category, description, price, cnt, rating, src } = req.body;
    if (name !== undefined) pie.name = name.trim();
    if (category !== undefined) pie.category = category.trim();
    if (description !== undefined) pie.description = description.trim();
    if (price !== undefined) pie.price = Number(price);
    if (cnt !== undefined) pie.cnt = Number(cnt);
    if (rating !== undefined) pie.rating = Number(rating);
    if (src !== undefined) pie.src = src.trim();

    res.json(pie);
});

/**
 * @swagger
 * /api/pies/{id}:
 *   delete:
 *     summary: Удаляет пирог
 *     tags: [Pies]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID пирога
 *     responses:
 *       204:
 *         description: Пирог успешно удален (нет тела ответа)
 *       404:
 *         description: Пирог не найден
 */
app.delete("/api/pies/:id", (req, res) => {
    const id = req.params.id;
    const exists = pies.some((p) => p.id === id);
    if (!exists) return res.status(404).json({ error: "Pie not found" });
    pies = pies.filter((p) => p.id !== id);
    res.status(204).send();
});

// 404 для всех остальных маршрутов
app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

// Глобальный обработчик ошибок (чтобы сервер не падал)
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});