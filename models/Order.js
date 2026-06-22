const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customer_name: {
        type: String,
        required: [true, 'Customer name is required']
    },
    contact_number: {
        type: String,
        required: [true, 'Contact number is required']
    },
    gold_weight_grams: {
        type: Number,
        required: [true, 'Gold weight in grams is required']
    },
    gold_carat: {
        type: String,
        required: [true, 'Gold carat is required'],
        enum: ['14K', '18K', '22K', '24K']
    },
    jewelry_type: {
        type: String,
        required: [true, 'Jewelry type is required']
    },
    has_gemstone: {
        type: Boolean,
        default: false
    },
    gemstone_type: {
        type: String
    },
    gemstone_carat: {
        type: Number
    },
    custom_design_required: {
        type: Boolean,
        default: false
    },
    design_image: {
        type: String // We will accept a base64 string or an image URL for the design image
    },
    status: {
        type: String,
        default: 'Pending',
        enum: ['Pending', 'In Progress', 'Completed', 'Cancelled']
    }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } // Maps standard timestamps to the user's requested field names
});

module.exports = mongoose.model('Order', orderSchema);
