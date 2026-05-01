const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Generate JWT token
const generateToken = (user, expiresIn = '24h') => {
    return jwt.sign(
        {
            id: user.id,
            tenantId: user.tenantId,
            role: user.role,
            email: user.email,
        },
        process.env.JWT_SECRET || 'your_secret_key',
        { expiresIn }
    );
};

// Generate refresh token
const generateRefreshToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            tenantId: user.tenantId,
        },
        process.env.JWT_REFRESH_SECRET || 'your_refresh_secret',
        { expiresIn: '7d' }
    );
};

// Verify token
const verifyToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
    } catch (error) {
        return null;
    }
};

// Hash password
const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
};

// Compare password
const comparePassword = async (password, hashedPassword) => {
    return bcrypt.compare(password, hashedPassword);
};

module.exports = {
    generateToken,
    generateRefreshToken,
    verifyToken,
    hashPassword,
    comparePassword,
};
