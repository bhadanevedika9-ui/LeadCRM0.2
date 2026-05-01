require('dotenv').config();
const db = require('../models');
const { hashPassword } = require('../utils/tokenUtils');

const seedDatabase = async () => {
    try {
        console.log('Starting database seeding...');

        // Sync database
        await db.sequelize.sync({ alter: true });
        console.log('Database synced');

        // Create Tenant
        const tenant = await db.Tenant.create({
            name: 'Demo School',
            email: 'admin@demoschool.com',
            phone: '+1234567890',
            address: '123 Education Street',
            city: 'City Name',
            state: 'State Name',
            country: 'Country Name',
            zipCode: '12345',
            subscriptionStatus: 'active',
            subscriptionTier: 'professional',
        });
        console.log('Tenant created:', tenant.id);

        // Create School
        const school = await db.School.create({
            tenantId: tenant.id,
            name: 'Demo School',
            email: 'school@demoschool.com',
            phone: '+1234567890',
            principalName: 'Mr. Principal',
            principalEmail: 'principal@demoschool.com',
            establishedYear: 2000,
        });
        console.log('School created:', school.id);

        // Create Branches
        const branch1 = await db.Branch.create({
            tenantId: tenant.id,
            schoolId: school.id,
            name: 'Main Campus',
            code: 'MAIN',
            address: '123 Main St',
            city: 'City',
            phone: '+1111111111',
            managerName: 'Manager One',
        });

        const branch2 = await db.Branch.create({
            tenantId: tenant.id,
            schoolId: school.id,
            name: 'Secondary Campus',
            code: 'SEC',
            address: '456 Secondary St',
            city: 'City',
            phone: '+2222222222',
            managerName: 'Manager Two',
        });
        console.log('Branches created');

        // Create Admin User
        const hashedPassword = await hashPassword('Admin@123');
        const adminUser = await db.User.create({
            tenantId: tenant.id,
            schoolId: school.id,
            branchId: branch1.id,
            firstName: 'Admin',
            lastName: 'User',
            email: 'admin@demoschool.com',
            password: hashedPassword,
            phone: '+1234567890',
            role: 'school_admin',
            isActive: true,
        });
        console.log('Admin user created');

        // Create Sample Users
        const counselors = [];
        for (let i = 1; i <= 3; i++) {
            const hashedPwd = await hashPassword('Password@123');
            const counselor = await db.User.create({
                tenantId: tenant.id,
                schoolId: school.id,
                branchId: i % 2 === 0 ? branch1.id : branch2.id,
                firstName: `Counselor${i}`,
                lastName: 'Staff',
                email: `counselor${i}@demoschool.com`,
                password: hashedPwd,
                phone: `+123456789${i}`,
                role: 'counselor',
                isActive: true,
            });
            counselors.push(counselor);
        }
        console.log('Counselor users created');

        // Create Sample Leads
        const leadSources = ['website', 'referral', 'social_media', 'advertisement', 'direct_contact'];
        const statuses = ['new', 'contacted', 'qualified', 'tour_scheduled', 'application_started'];
        const grades = ['Nursery', 'KG', '1st', '2nd', '3rd', '4th', '5th'];

        for (let i = 1; i <= 20; i++) {
            const lead = await db.Lead.create({
                tenantId: tenant.id,
                branchId: i % 2 === 0 ? branch1.id : branch2.id,
                refNo: `LEAD-${Date.now()}-${i}`,
                studentFirstName: `Student${i}`,
                studentLastName: `Name${i}`,
                studentEmail: `student${i}@email.com`,
                studentPhone: `+1234567${String(i).padStart(3, '0')}`,
                studentDOB: new Date(2015, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
                studentGender: i % 2 === 0 ? 'male' : 'female',
                applyingForGrade: grades[Math.floor(Math.random() * grades.length)],
                fatherName: `Father${i}`,
                fatherPhone: `+1234567${String(i).padStart(3, '0')}`,
                motherName: `Mother${i}`,
                motherPhone: `+1234567${String(i).padStart(3, '0')}`,
                leadSource: leadSources[Math.floor(Math.random() * leadSources.length)],
                assignedCounselorId: counselors[Math.floor(Math.random() * counselors.length)].id,
                priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
                status: statuses[Math.floor(Math.random() * statuses.length)],
                score: Math.floor(Math.random() * 100),
                createdBy: adminUser.id,
                updatedBy: adminUser.id,
            });
        }
        console.log('20 sample leads created');

        // Create Sample Activities
        for (let i = 1; i <= 10; i++) {
            await db.Activity.create({
                tenantId: tenant.id,
                leadId: (i % 20) + 1,
                activityType: ['call', 'email', 'meeting', 'campus_tour'][Math.floor(Math.random() * 4)],
                title: `Activity ${i}`,
                description: `This is a sample activity ${i}`,
                status: 'completed',
                performedBy: counselors[Math.floor(Math.random() * counselors.length)].id,
                activityDate: new Date(),
                createdBy: adminUser.id,
                updatedBy: adminUser.id,
            });
        }
        console.log('Sample activities created');

        // Create Sample Settings
        await db.Settings.create({
            tenantId: tenant.id,
            settingKey: 'schoolLogo',
            settingValue: 'https://via.placeholder.com/200',
            category: 'branding',
            createdBy: adminUser.id,
        });

        await db.Settings.create({
            tenantId: tenant.id,
            settingKey: 'primaryColor',
            settingValue: '#007bff',
            category: 'branding',
            createdBy: adminUser.id,
        });

        console.log('Sample settings created');

        console.log('\n✅ Database seeding completed successfully!');
        console.log(`
        ===== LOGIN CREDENTIALS =====
        Email: admin@demoschool.com
        Password: Admin@123
        ==============================
        `);

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

// Run seeder
seedDatabase();
