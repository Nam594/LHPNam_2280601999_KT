const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  
  if (id && !id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format'
    });
  }
  
  next();
};

const validateUserCreation = (req, res, next) => {
  const { username, password, email, role } = req.body;
  
  if (!username || !password || !email || !role) {
    return res.status(400).json({
      success: false,
      message: 'Username, password, email, and role are required'
    });
  }
  
  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format'
    });
  }
  
  next();
};

const validateRoleCreation = (req, res, next) => {
  const { name } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      message: 'Role name is required'
    });
  }
  
  next();
};

module.exports = {
  validateObjectId,
  validateUserCreation,
  validateRoleCreation
};