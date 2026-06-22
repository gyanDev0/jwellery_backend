const Collection = require('../models/Collection');

// @desc    Create new jewelry collection
// @route   POST /api/collections
// @access  Public
const createCollection = async (req, res) => {
    try {
        const { name, description, image_url } = req.body;

        const collectionExists = await Collection.findOne({ name });
        if (collectionExists) {
            return res.status(400).json({ message: 'Collection already exists' });
        }

        const collection = new Collection({
            name,
            description,
            image_url
        });

        const createdCollection = await collection.save();
        res.status(201).json(createdCollection);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all collections (Mock Data)
// @route   GET /api/collections
// @access  Public
const getCollections = async (req, res) => {
    try {
        const fakeCollections = [
            {
                _id: "1",
                name: "Bridal Elegance",
                description: "Exclusive and luxurious pieces crafted for your special day.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=1"
            },
            {
                _id: "2",
                name: "Everyday Sparkle",
                description: "Minimalist and elegant jewelry designed for daily wear.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=2"
            },
            {
                _id: "3",
                name: "Vintage Classics",
                description: "Timeless designs inspired by historical eras.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=3"
            },
            {
                _id: "4",
                name: "The Gemstone Collection",
                description: "Vibrant and colorful pieces featuring ethically sourced gemstones.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=4"
            },
            {
                _id: "5",
                name: "Men's Signet Rings",
                description: "Bold and distinguished rings crafted for the modern gentleman.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=5"
            },
            {
                _id: "6",
                name: "Pearl Perfection",
                description: "Classic freshwater and cultured pearls for a sophisticated look.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=6"
            },
            {
                _id: "7",
                name: "The Royal Gold Collection",
                description: "Pure 22K and 24K gold ornaments featuring intricate traditional designs.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=7"
            },
            {
                _id: "8",
                name: "Custom Nameplates",
                description: "Personalized necklaces and bracelets tailored exactly to your name.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=8"
            },
            {
                _id: "9",
                name: "Platinum Promise",
                description: "Ultra-durable, premium platinum bands for everlasting commitments.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=9"
            },
            {
                _id: "10",
                name: "Boho Chic Silver",
                description: "Oxidized silver pieces with a rustic, bohemian aesthetic.",
                image_url: "https://loremflickr.com/600/400/jewelry?lock=10"
            }
        ];
        res.json(fakeCollections);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createCollection,
    getCollections
};
