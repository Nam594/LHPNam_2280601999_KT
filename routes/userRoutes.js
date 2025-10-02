const express = require('express');
const router = express.Router();
const {
  createUser,
  getAllUsers,
  getUserById,
  getUserByUsername,
  updateUser,
  deleteUser,
  activateUser
} = require('../controllers/userController');
const { validateObjectId, validateUserCreation } = require('../middleware/validation');

// CREATE - Tạo user mới
router.post('/', validateUserCreation, createUser);

// READ - Lấy tất cả users (có search theo username, fullName)
router.get('/', getAllUsers);

// READ - Lấy user theo ID
router.get('/id/:id', validateObjectId, getUserById);

// READ - Lấy user theo username
router.get('/username/:username', getUserByUsername);

// UPDATE - Cập nhật user
router.put('/:id', validateObjectId, updateUser);

// DELETE - Xóa mềm user
router.delete('/:id', validateObjectId, deleteUser);

// POST - Kích hoạt user (chuyển status về true)
router.post('/activate', activateUser);

module.exports = router;