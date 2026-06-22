const express = require('express');
const router = express.Router();
const { createCollection, getCollections } = require('../controllers/collectionController');

router.route('/').post(createCollection).get(getCollections);

module.exports = router;
