
const express = require('express');
const itemsRouter = require('./routes/items');

const app = express();

const PORT = 3000;

// Logger Middleware
app.use((req, res, next) => {
    console.log({
        method: req.method,
        url: req.url,
        time: new Date().toLocaleString()
    });

    next();
});

app.use(express.json());

app.use('/api/items', itemsRouter);


// Central Error Handler
app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
        message: 'Internal Server Error'
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
