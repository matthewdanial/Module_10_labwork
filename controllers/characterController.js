"use strict";
const axios = require('axios');

// characters by page
const getCharacters = (req, res) => {
  let page = req.query.page || 1;
  axios.get(`https://rickandmortyapi.com/api/character?page=${page}`)
    .then(response => res.send({ result: 200, data: response.data }))
    .catch(err => {
      console.log(err.message);
      res.send({ result: 500, error: err.message })
    })
}

// one character
const getCharacterById = (req, res) => {
  axios.get(`https://rickandmortyapi.com/api/character/${req.params.id}`)
    .then(response => res.send({ result: 200, data: response.data }))
    .catch(err => {
      console.log(err.message);
      res.send({ result: 500, error: err.message })
    })
}

module.exports = {
  getCharacters, getCharacterById
}