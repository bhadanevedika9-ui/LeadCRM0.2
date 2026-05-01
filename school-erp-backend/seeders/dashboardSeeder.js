const db = require('../models');
const bcrypt = require('bcryptjs');

const seed = async () => {
    try {
        await db.sequelize.sync({ force: true }); // drop and recreate tables

        const tenant = await db.Tenant.create({
            schoolName: 'Demo School',
            subdomain: 'demo',
            campusName: 'Main Campus',
            location: 'New York',
        });

        const hashedPassword = await bcrypt.hash('password123', 10);

        const user = await db.User.create({
            tenantId: tenant.id,
            name: 'Admin User',
            email: 'admin@demo.com',
            password: hashedPassword,
            role: 'Admin',
        });

        const leads = await db.Lead.bulkCreate([
            {
                tenantId: tenant.id,
                studentFirstName: 'John',
                studentLastName: 'Doe',
                grade: 'Grade 1',
                source: 'Website',
                status: 'Interested',
                createdAt: new Date('2023-08-01'),
            },
            {
                tenantId: tenant.id,
                studentFirstName: 'Jane',
                studentLastName: 'Smith',
                grade: 'Grade 2',
                source: 'Referral',
                status: 'Admitted',
                createdAt: new Date('2023-08-15'),
            },
            {
                tenantId: tenant.id,
                studentFirstName: 'Alice',
                studentLastName: 'Johnson',
                grade: 'Grade 1',
                source: 'Social Media',
                status: 'Follow-up',
                createdAt: new Date('2023-09-01'),
            },
            {
                tenantId: tenant.id,
                studentFirstName: 'Bob',
                studentLastName: 'Brown',
                grade: 'Grade 3',
                source: 'Website',
                status: 'Not Interested',
                createdAt: new Date('2023-09-10'),
            },
        ]);

        await db.Activity.bulkCreate([
            {
                tenantId: tenant.id,
                leadId: leads[0].id,
                type: 'call',
                description: 'Scheduled campus tour for Grade 1 admission',
                status: 'completed',
                createdAt: new Date(),
            },
            {
                tenantId: tenant.id,
                leadId: leads[1].id,
                type: 'email',
                description: 'Sent admission confirmation email',
                status: 'completed',
                createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 min ago
            },
        ]);

        console.log('Seeding completed');
    } catch (error) {
        console.error('Seeding error:', error);
    } finally {
        process.exit();
    }
};

seed();