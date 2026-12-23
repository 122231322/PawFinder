
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const Pet = require('../models/Pet');

const pets = [
    {
        name: 'Luna',
        species: 'Dog',
        category: 'Dogs',
        breed: 'Golden Retriever Mix',
        age: '2 years',
        ageGroup: 'Adult',
        gender: 'Female',
        location: 'Tbilisi',
        personality: ['Friendly', 'Playful', 'Gentle'],
        description: 'Luna is a warm-hearted golden mix who loves morning walks in the park and curling up beside her favorite people. She gets along wonderfully with children and other dogs.',
        image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
        ],
    },
    {
        name: 'Milo',
        species: 'Cat',
        category: 'Cats',
        breed: 'European Shorthair',
        age: '1 year',
        ageGroup: 'Young',
        gender: 'Male',
        location: 'Batumi',
        personality: ['Curious', 'Affectionate', 'Calm'],
        description: 'Milo is a bright-eyed tabby who enjoys sunny windowsills, feather toys, and quiet afternoons. He purrs the moment you scratch behind his ears.',
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
        ],
    },
    {
        name: 'Bella',
        species: 'Dog',
        category: 'Dogs',
        breed: 'Labrador Retriever',
        age: '3 years',
        ageGroup: 'Adult',
        gender: 'Female',
        location: 'Kutaisi',
        personality: ['Loyal', 'Energetic', 'Smart'],
        description: 'Bella is an intelligent and devoted companion who already knows basic commands. She thrives in an active home where she can explore outdoors and play fetch.',
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
        ],
    },
    {
        name: 'Simba',
        species: 'Cat',
        category: 'Cats',
        breed: 'Ginger Tabby',
        age: '8 months',
        ageGroup: 'Young',
        gender: 'Male',
        location: 'Tbilisi',
        personality: ['Playful', 'Brave', 'Social'],
        description: 'Simba is a cheerful young kitten full of energy and curiosity. He loves chasing toy mice and greeting visitors at the door.',
        image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=800&q=80',
        ],
    },
    {
        name: 'Charlie',
        species: 'Dog',
        category: 'Dogs',
        breed: 'Beagle',
        age: '6 years',
        ageGroup: 'Senior',
        gender: 'Male',
        location: 'Rustavi',
        personality: ['Gentle', 'Calm', 'Sweet'],
        description: 'Charlie is a sweet senior Beagle with a gentle soul. He enjoys leisurely strolls, cozy blankets, and peaceful company.',
        image: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=800&q=80',
    },
    {
        name: 'Cleo',
        species: 'Cat',
        category: 'Cats',
        breed: 'Siamese Mix',
        age: '4 years',
        ageGroup: 'Adult',
        gender: 'Female',
        location: 'Tbilisi',
        personality: ['Talkative', 'Affectionate', 'Clever'],
        description: 'Cleo is an expressive, affectionate cat who loves chatting with her humans and lounging on soft cushions.',
        image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=800&q=80',
    },
    {
        name: 'Coco',
        species: 'Rabbit',
        category: 'Other',
        breed: 'Holland Lop',
        age: '1 year',
        ageGroup: 'Young',
        gender: 'Female',
        location: 'Batumi',
        personality: ['Quiet', 'Gentle', 'Curious'],
        description: 'Coco is a soft, floppy-eared rabbit who loves fresh leafy greens and hopping around a safe indoor playpen.',
        image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80',
    },
    {
        name: 'Rocky',
        species: 'Dog',
        category: 'Dogs',
        breed: 'Shepherd Mix',
        age: '7 months',
        ageGroup: 'Young',
        gender: 'Male',
        location: 'Kutaisi',
        personality: ['Eager', 'Loving', 'Active'],
        description: 'Rocky is a bright, eager-to-learn puppy looking for a patient family to grow up with. He adores belly rubs and outdoor adventures.',
        image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
    },
];

async function seedPets() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'pawfinder',
        });

        console.log('Connected to MongoDB.');

        const existingCount = await Pet.countDocuments();

        if (existingCount > 0) {
            console.log(`Seed cancelled: ${existingCount} pets already exist.`);
            return;
        }

        const insertedPets = await Pet.insertMany(pets);

        console.log(`Successfully added ${insertedPets.length} pets!`);
    } catch (error) {
        console.error('Seeding failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedPets();
