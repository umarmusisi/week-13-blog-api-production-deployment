const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/user');
const Article = require('./models/Article');

const seedArticles = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        // Find an existing user
        const user = await User.findOne();

        if (!user) {
            throw new Error(
                'No user found. Please register a user before running the seed script.'
            );
        }

        // Sample articles
        const articles = [
            {
                title: 'Introduction to Backend Development',
                content: 'Backend development involves building server-side applications, APIs, database integrations and business logic.',
                author: user.name,
                category: 'Technology',
                tags: ['Backend', 'Node.js', 'Express'],
                userId: user._id
            },
            {
                title: 'Understanding MongoDB and Mongoose',
                content: 'MongoDB is a NoSQL database that stores information in flexible documents. Mongoose provides an object data modelling layer for Node.js applications.',
                author: user.name,
                category: 'Database',
                tags: ['MongoDB', 'Mongoose', 'Database'],
                userId: user._id
            }
        ];

        // Insert articles
        const insertedArticles = await Article.insertMany(articles);

        console.log(
            `${insertedArticles.length} articles inserted successfully`
        );

        console.log(insertedArticles);

    } catch (error) {
        console.error('Seeding failed:', error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
};

seedArticles();