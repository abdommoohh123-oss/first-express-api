const express = require('express');

const router = express.Router();

const db = require('../db');


// Get all items


router.get('/', (req, res) => {

    const type = req.query.type;
    const search = req.query.search;
    const sort = req.query.sort || 'newest';

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (sort !== 'newest' && sort !== 'oldest') {
    return res.status(400).json({
        message: 'Sort must be newest or oldest'
    });
}

    if (!Number.isInteger(page) || page < 1) {
        return res.status(400).json({
            message: 'Page must be a positive integer'
        });
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
        return res.status(400).json({
            message: 'Limit must be between 1 and 50'
        });
    }

    if (type && type !== 'note' && type !== 'link') {
        return res.status(400).json({
            message: 'Invalid type'
        });
    }

    const offset = (page - 1) * limit;

    const conditions = [];
    const params = [];

    if (type) {
        conditions.push('type = ?');
        params.push(type);
    }

    if (search) {
        conditions.push('title LIKE ?');
        params.push(`%${search}%`);
    }

    const whereClause = conditions.length
        ? `WHERE ${conditions.join(' AND ')}`
        : '';

    const totalResult = db.prepare(`
        SELECT COUNT(*) AS total
        FROM items
        ${whereClause}
    `).get(...params);

    const total = totalResult.total;
    const orderBy = sort === 'newest'
    ? 'created_at DESC, id DESC'
    : 'created_at ASC, id ASC';

    const items = db.prepare(`
        SELECT *
        FROM items
        ${whereClause}
        ORDER BY ${orderBy}
        LIMIT ? OFFSET ?
    `).all(...params, limit, offset);

    res.json({
        page,
        limit,
        total,
        items
    });
});

// Get item by ID

router.get('/:id', (req, res) => {

    const id = Number(req.params.id);

    const foundItem = db.prepare(
        'SELECT * FROM items WHERE id = ?'
    ).get(id);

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

    const result = db.prepare(`
        INSERT INTO items (title, type, content)
        VALUES (?, ?, ?)
    `).run(title, type, content);

    const newItem = db.prepare(
        'SELECT * FROM items WHERE id = ?'
    ).get(result.lastInsertRowid);

    res.status(201).json(newItem);
});

// Update item
router.put('/:id', (req, res) => {

    const id = Number(req.params.id);

    const { title, type, content } = req.body;

    // Check if item exists
    const existingItem = db.prepare(
        'SELECT * FROM items WHERE id = ?'
    ).get(id);

    if (!existingItem) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    // Validation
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

    // Update item
    db.prepare(`
        UPDATE items
        SET title = ?, type = ?, content = ?
        WHERE id = ?
    `).run(title, type, content, id);

    // Get updated item
    const updatedItem = db.prepare(
        'SELECT * FROM items WHERE id = ?'
    ).get(id);

    res.json(updatedItem);
});
// Delete item
router.delete('/:id', (req, res) => {

    const id = Number(req.params.id);

    const result = db.prepare(
        'DELETE FROM items WHERE id = ?'
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    res.json({
        message: 'Item deleted successfully'
    });
});
module.exports = router;