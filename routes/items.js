const express = require('express');

const router = express.Router();

const items = [
    {
        id: 1,
        title: 'My first note',
        type: 'note',
        content: 'Learning Node.js'
    },
    {
        id: 2,
        title: 'Google',
        type: 'link',
        content: 'https://google.com'
    },
    {
        id: 3,
        title: 'React learning',
        type: 'note',
        content: 'Learning React'
    }
];
// Get all items
router.get('/', (req, res) => {

    const type = req.query.type;

    if (type && type !== 'note' && type !== 'link') {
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
// Get item by ID
router.get('/:id', (req, res) => {

    const id = Number(req.params.id);

    const foundItem = items.find(item => item.id === id);

    if (!foundItem) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    res.json(foundItem);
});
// Add new item
router.post('/', (req, res) => {

    const { title, type, content } = req.body;

    if (!title) {
        return res.status(400).json({
            message: 'Title is required'
        });
    }

    if (title.length >= 100) {
        return res.status(400).json({
            message: 'Title must be less than 100 characters'
        });
    }

    if (type !== 'note' && type !== 'link') {
        return res.status(400).json({
            message: 'Type must be note or link'
        });
    }

    if (type === 'link' && (!content || !content.startsWith('http'))) {
        return res.status(400).json({
            message: 'Link content must start with http'
        });
    }

    const newId = Math.max(...items.map(item => item.id), 0) + 1;

    const newItem = {
        id: newId,
        title,
        type,
        content
    };

    items.push(newItem);

    res.status(201).json(newItem);
});
// Update item
router.put('/:id', (req, res) => {

    const id = Number(req.params.id);

    const foundItem = items.find(item => item.id === id);

    if (!foundItem) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    const { title, type, content } = req.body;

    if (!title || title.length >= 100) {
        return res.status(400).json({
            message: 'Title is required and must be less than 100 characters'
        });
    }

    if (type !== 'note' && type !== 'link') {
        return res.status(400).json({
            message: 'Type must be note or link'
        });
    }

    if (type === 'link' && (!content || !content.startsWith('http'))) {
        return res.status(400).json({
            message: 'Link content must start with http'
        });
    }

    foundItem.title = title;
    foundItem.type = type;
    foundItem.content = content;

    res.json(foundItem);
});
// Delete item
router.delete('/:id', (req, res) => {

    const id = Number(req.params.id);

    const itemIndex = items.findIndex(item => item.id === id);

    if (itemIndex === -1) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    items.splice(itemIndex, 1);

    res.json({
        message: 'Item deleted successfully'
    });
});
module.exports = router;