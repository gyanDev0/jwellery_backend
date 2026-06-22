const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Collection name is required'],
        unique: true
    },
    description: {
        type: String
    },
    image_url: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Collection', collectionSchema);
