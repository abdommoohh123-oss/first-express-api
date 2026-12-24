const express = require('express');

const app = express();

const PORT = 3000;
const items = [
    { id: 1, name: 'Laptop', type: 'device' },
    { id: 2, name: 'Google', type: 'link' },
    { id: 3, name: 'Mobile', type: 'device' }
];
//get item by id
app.get('/api/items/:id', (req, res) => {
    const id = Number(req.params.id);

    const foundItem = items.find(item => item.id === id);

    if (!foundItem) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    res.json(foundItem);
});

//get items by type
app.get('/api/items', (req, res) => {

    const type = req.query.type;

    if (type && type !== 'device' && type !== 'link') {
        return res.status(400).json({
            message: 'Invalid type'
        });
    }

    if (type) {
        const filteredItems = items.filter(item => item.type === type);

        return res.json(filteredItems);
    }

    res.json(items);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});