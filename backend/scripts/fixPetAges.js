
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const connectMongoDB = require('../config/mongoose');
const Pet = require('../models/Pet');

const petAges = {
    Luna: '2 years',
    Milo: '1 year',
    Bella: '3 years',
    Simba: '8 months',
    Charlie: '6 years',
    Cleo: '4 years',
    Coco: '1 year',
    Rocky: '7 months',
};

async function fixPetAges() {
    try {
        await connectMongoDB();

        for (const [name, age] of Object.entries(petAges)) {
            const result = await Pet.updateOne(
                { name },
                { $set: { age } }
            );

            console.log(`${name}: ${result.modifiedCount ? 'Updated' : 'Already correct or not found'}`);
        }

        console.log('Pet age update completed!');
    } catch (error) {
        console.error('Error updating pet ages:', error);
    } finally {
        await require('mongoose').disconnect();
    }
}

fixPetAges();
