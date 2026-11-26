const express = require('express');
const router = new express.Router();
const CustomerController = require('../controllers/customer');

router.get('/', CustomerController.getAllCustomers);
router.get('/:id', CustomerController.getCustomerById);
router.post('/', CustomerController.createCustomer);
router.patch('/:id', CustomerController.saveCustomer);
router.delete('/:id', CustomerController.deleteCustomer);

module.exports = router;
