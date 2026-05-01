const db = require('../models');
const { hashPassword, comparePassword, generateToken, generateRefreshToken } = require('../utils/tokenUtils');
const { generateRefNo } = require('../utils/helperFunctions');

class AuthService {
    // Register a new school
    async registerSchool(data) {
        try {
            // Create tenant (school)
            const tenant = await db.Tenant.create({
                name: data.schoolName,
                email: data.email,
                phone: data.phone,
                address: data.address,
                city: data.city,
                state: data.state,
                country: data.country,
                zipCode: data.zipCode,
                subscriptionStatus: 'active',
                subscriptionTier: 'basic',
            });

            // Hash password
            const hashedPassword = await hashPassword(data.password);

            // Create admin user for this tenant
            const user = await db.User.create({
                tenantId: tenant.id,
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                password: hashedPassword,
                phone: data.phone,
                role: 'school_admin',
                isActive: true,
            });

            // Generate tokens
            const token = generateToken(user);
            const refreshToken = generateRefreshToken(user);

            return {
                token,
                refreshToken,
                user: {
                    id: user.id,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                    tenantId: user.tenantId,
                },
                tenant: {
                    id: tenant.id,
                    name: tenant.name,
                    email: tenant.email,
                },
            };
        } catch (error) {
            throw new Error(`Registration failed: ${error.message}`);
        }
    }

    // Login user
    async login(email, password) {
        try {
            const user = await db.User.findOne({ where: { email } });

            if (!user) {
                throw new Error('Invalid email or password');
            }

            const passwordMatch = await comparePassword(password, user.password);
            if (!passwordMatch) {
                throw new Error('Invalid email or password');
            }

            if (!user.isActive) {
                throw new Error('User account is inactive');
            }

            // Update last login
            await user.update({ lastLogin: new Date() });

            const token = generateToken(user);
            const refreshToken = generateRefreshToken(user);

            return {
                token,
                refreshToken,
                user: {
                    id: user.id,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                    tenantId: user.tenantId,
                },
            };
        } catch (error) {
            throw new Error(error.message);
        }
    }

    // Refresh token
    async refreshToken(oldRefreshToken) {
        try {
            const decoded = require('jsonwebtoken').verify(
                oldRefreshToken,
                process.env.JWT_REFRESH_SECRET || 'your_refresh_secret'
            );

            const user = await db.User.findByPk(decoded.id);
            if (!user) {
                throw new Error('User not found');
            }

            const token = generateToken(user);
            const refreshToken = generateRefreshToken(user);

            return { token, refreshToken };
        } catch (error) {
            throw new Error('Invalid refresh token');
        }
    }

    // Get current user
    async getCurrentUser(userId) {
        try {
            const user = await db.User.findOne({
                where: { id: userId },
                include: [
                    { model: db.Tenant, as: 'tenant' },
                    { model: db.School, as: 'school' },
                    { model: db.Branch, as: 'branch' },
                ],
            });

            if (!user) {
                throw new Error('User not found');
            }

            return user;
        } catch (error) {
            throw new Error(error.message);
        }
    }

    // Forgot password
    async forgotPassword(email) {
        try {
            const user = await db.User.findOne({ where: { email } });

            if (!user) {
                throw new Error('User not found');
            }

            const resetToken = require('jsonwebtoken').sign(
                { id: user.id },
                process.env.JWT_SECRET || 'your_secret_key',
                { expiresIn: '1h' }
            );

            const resetExpires = new Date(Date.now() + 3600000); // 1 hour

            await user.update({
                passwordResetToken: resetToken,
                passwordResetExpires: resetExpires,
            });

            return {
                message: 'Password reset link sent to email',
                resetToken, // In production, send this via email
            };
        } catch (error) {
            throw new Error(error.message);
        }
    }

    // Reset password
    async resetPassword(token, newPassword) {
        try {
            const decoded = require('jsonwebtoken').verify(
                token,
                process.env.JWT_SECRET || 'your_secret_key'
            );

            const user = await db.User.findOne({
                where: {
                    id: decoded.id,
                    passwordResetToken: token,
                    passwordResetExpires: { [require('sequelize').Op.gt]: new Date() },
                },
            });

            if (!user) {
                throw new Error('Invalid or expired reset token');
            }

            const hashedPassword = await hashPassword(newPassword);

            await user.update({
                password: hashedPassword,
                passwordResetToken: null,
                passwordResetExpires: null,
            });

            return { message: 'Password reset successfully' };
        } catch (error) {
            throw new Error(error.message);
        }
    }
}

module.exports = new AuthService();
