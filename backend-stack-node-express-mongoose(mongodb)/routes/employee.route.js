const express = require('express');
const employeeRoute = express.Router();
const employee = require('../controllers/employee.controller.js');

employeeRoute.post('/create', employee.create);

employeeRoute.get('/all',employee.findAll);

employeeRoute.get('/:_id/one', employee.findOne);

employeeRoute.put('/:_id/update', employee.update);

employeeRoute.delete('/:_id/delete', employee.delete);

module.exports = employeeRoute;