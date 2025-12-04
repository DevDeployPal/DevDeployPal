// Authentication and Authorization Middleware

/**
 * Middleware to check if user is authenticated
 */
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({ 
    error: 'Authentication required',
    message: 'You must be logged in to access this resource' 
  });
};

/**
 * Middleware to check if user is an admin
 */
const isAdmin = (req, res, next) => {
  if (req.isAuthenticated() && req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ 
    error: 'Access denied',
    message: 'Admin privileges required' 
  });
};

/**
 * Middleware to check if user owns the resource or is an admin
 */
const isOwnerOrAdmin = (resourceUserId) => {
  return (req, res, next) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ 
        error: 'Authentication required',
        message: 'You must be logged in to access this resource' 
      });
    }

    const isOwner = req.user.id === resourceUserId || req.user.githubId === resourceUserId;
    const isAdminUser = req.user.role === 'admin';

    if (isOwner || isAdminUser) {
      return next();
    }

    return res.status(403).json({ 
      error: 'Access denied',
      message: 'You do not have permission to access this resource' 
    });
  };
};

/**
 * Middleware to check if user account is active
 */
const isActive = (req, res, next) => {
  if (req.isAuthenticated() && req.user && req.user.isActive !== false) {
    return next();
  }
  return res.status(403).json({ 
    error: 'Account inactive',
    message: 'Your account has been deactivated. Please contact support.' 
  });
};

module.exports = {
  isAuthenticated,
  isAdmin,
  isOwnerOrAdmin,
  isActive
};
