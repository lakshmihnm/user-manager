const { pool } = require('../db');
const { v4: uuidv4 } = require('uuid');

const createUser = async (req, res) => {
  const { id, name, role } = req.body;

  if (!id || !name || !role) {
    return res.status(400).json({ error: 'All fields (id, name, role) are required.' });
  }

  try {
    const existing = await pool.query('SELECT id FROM users WHERE id = $1', [id]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: `User with ID "${id}" already exists.` });
    }

    const result = await pool.query(
      'INSERT INTO users (id, name, role, created_at) VALUES ($1, $2, $3, NOW()) RETURNING *',
      [id.trim(), name.trim(), role.trim()]
    );
    res.status(201).json({ message: 'User created successfully.', user: result.rows[0] });
  } catch (err) {
    console.error('createUser error:', err.message);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const getUsers = async (req, res) => {
  const { search, searchField, sortBy, order } = req.query;

  let query = 'SELECT * FROM users';
  const params = [];
  const conditions = [];

  if (search && searchField) {
    const field = ['name', 'role'].includes(searchField) ? searchField : 'name';
    conditions.push(`LOWER(${field}) LIKE $${params.length + 1}`);
    params.push(`%${search.toLowerCase()}%`);
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  const validSortFields = ['name', 'id', 'created_at'];
  const sortField = validSortFields.includes(sortBy) ? sortBy : 'created_at';
  const sortOrder = order === 'DESC' ? 'DESC' : 'ASC';
  query += ` ORDER BY ${sortField} ${sortOrder}`;

  try {
    const result = await pool.query(query, params);
    res.json({ users: result.rows, total: result.rowCount });
  } catch (err) {
    console.error('getUsers error:', err.message);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }
    res.json({ message: 'User deleted.', user: result.rows[0] });
  } catch (err) {
    console.error('deleteUser error:', err.message);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

module.exports = { createUser, getUsers, deleteUser };