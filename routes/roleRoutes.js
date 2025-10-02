const express = require('express');
const router = express.Router();
const {
  createRole,
  getAllRoles,
  getRoleById,
  updateRole,
  deleteRole
} = require('../controllers/roleController');
const { validateObjectId, validateRoleCreation } = require('../middleware/validation');

// CREATE - Tạo role mới
router.post('/', validateRoleCreation, createRole);

// READ - Lấy tất cả roles
router.get('/', getAllRoles);

// READ - Lấy role theo ID
router.get('/:id', validateObjectId, getRoleById);

// UPDATE - Cập nhật role
router.put('/:id', validateObjectId, updateRole);

// DELETE - Xóa mềm role
router.delete('/:id', validateObjectId, deleteRole);

module.exports = router;