const db = require('../models');

class SettingsService {
    async getSetting(tenantId, settingKey) {
        const setting = await db.Settings.findOne({
            where: { tenantId, settingKey },
        });
        return setting;
    }

    async getSettings(tenantId, category = null) {
        const where = { tenantId };
        if (category) where.category = category;

        const settings = await db.Settings.findAll({ where });
        return settings;
    }

    async saveSetting(tenantId, settingKey, settingValue, category, userId) {
        const [setting] = await db.Settings.findOrCreate({
            where: { tenantId, settingKey },
            defaults: { settingValue, category, createdBy: userId },
        });

        if (!setting.isNewRecord) {
            await setting.update({ settingValue, category, updatedBy: userId });
        }

        return setting;
    }

    async getBrandingSettings(tenantId) {
        const settings = await db.Settings.findAll({
            where: { tenantId, category: 'branding' },
        });

        const result = {};
        settings.forEach(s => {
            result[s.settingKey] = s.settingValue;
        });

        return result;
    }

    async getEmailSettings(tenantId) {
        const settings = await db.Settings.findAll({
            where: { tenantId, category: 'email' },
        });

        const result = {};
        settings.forEach(s => {
            result[s.settingKey] = s.settingValue;
        });

        return result;
    }
}

module.exports = new SettingsService();
