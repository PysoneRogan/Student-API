const express = require('express');
const router = express.Router();

const {createStudent, getStudents} = require('../controllers/studentController.js');
const {validateStudent} = require('../middleware/validation.js');

//Validation
router.post('/students', validateStudent, createStudent);
//Get students
router.get('/students', getStudents);

module.exports = router;