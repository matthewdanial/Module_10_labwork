const express = require("express");
const router = express.Router();
const Controllers = require("../controllers"); // index.js

// query - ?page=1
router.get('/', (req, res) => {
  Controllers.characterController.getCharacters(req, res);
})

// param - /:id
router.get('/:id', (req, res) => {
  Controllers.characterController.getCharacterById(req, res);
})

module.exports = router;