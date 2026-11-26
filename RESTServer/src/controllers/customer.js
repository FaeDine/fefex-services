const errHandler = require('../common/error');
const Customer = require('../models/customer');

/**
 * Get all customers
 */
const getAllCustomers = (req, res) => {
    res.status(200).json(Customer.findAll());
};

/**
 * Get one customer
 */
const getCustomerById = (req, res) => {
    const id = req.params.id;
    const customer = Customer.findById(id);

    if (!customer) return errHandler(res, `Customer ${id} not found`, 404);

    res.status(200).json(customer);
};

/**
 * Create customer
 */
const createCustomer = (req, res) => {
    const errs = Customer.validate(req.body);
    if (errs.length) return errHandler(res, errs, 400);

    res.status(200).json(Customer.create(req.body));
};

/**
 * Save customer changes. Only the properties sent are changed.
 */
const saveCustomer = (req, res) => {
    const id = req.params.id;
    const allowedUpdates = ['id', 'firstName', 'lastName', 'ssn'];
    const isValidOperation = Object.keys(req.body).every(key => allowedUpdates.includes(key));

    if (!isValidOperation) return errHandler(res, 'Invalid properties for update', 400);

    const existing = Customer.findById(id);
    if (!existing) return errHandler(res, `Customer ${id} not found`, 404);

    const errs = Customer.validate({ ...existing, ...req.body }, id);
    if (errs.length) return errHandler(res, errs, 400);

    res.status(200).json(Customer.update(id, req.body));
};

/**
 * Delete customer
 */
const deleteCustomer = (req, res) => {
    const id = req.params.id;

    if (!Customer.remove(id)) return errHandler(res, `Customer ${id} not found`, 404);

    res.status(200).json({ message: `Customer ${id} has been deleted` });
};

module.exports = {
    getCustomerById,
    getAllCustomers,
    createCustomer,
    saveCustomer,
    deleteCustomer
};
