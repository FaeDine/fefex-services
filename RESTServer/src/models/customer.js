const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'customers.json');
const SEED_FILE = path.join(__dirname, '..', '..', 'data', 'customers.seed.json');

// First run: start from the seed data
if (!fs.existsSync(DATA_FILE)) {
    fs.copyFileSync(SEED_FILE, DATA_FILE);
}

const readAll = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
const writeAll = (customers) => fs.writeFileSync(DATA_FILE, JSON.stringify(customers, null, 2));

const SSN_PATTERN = /^\d{3}-\d{3}-\d{3}$/;

/**
 * Same rules as the original Mongoose schema.
 * Returns an array of messages (empty when the customer is valid).
 * @param {*} customer the customer to check
 * @param {*} ignoreId id of the customer being updated, so it doesn't clash with itself
 */
const validate = (customer, ignoreId) => {
    const errs = [];
    const first = (customer.firstName ?? '').toString().trim();
    const last = (customer.lastName ?? '').toString().trim();
    const ssn = (customer.ssn ?? '').toString().trim();

    if (!first) errs.push('First name is required');
    else if (first.length < 3) errs.push('First name must be 3 characters or greater');

    if (!last) errs.push('Last name is required');
    else if (last.length < 5) errs.push('Last name must be 5 characters or greater');

    if (!ssn) errs.push('Social Insurance number is required');
    else if (!SSN_PATTERN.test(ssn)) errs.push('Social insurance number is invalid');
    else if (readAll().some(c => c.ssn === ssn && c.id !== ignoreId)) errs.push('ssn must be unique');

    return errs;
};

const clean = (c) => ({
    firstName: (c.firstName ?? '').toString().trim(),
    lastName: (c.lastName ?? '').toString().trim(),
    ssn: (c.ssn ?? '').toString().trim()
});

const findAll = () => readAll();
const findById = (id) => readAll().find(c => c.id === id);

const create = (data) => {
    const customers = readAll();
    const nextId = String(Math.max(0, ...customers.map(c => Number(c.id) || 0)) + 1);
    const customer = { id: nextId, ...clean(data) };
    customers.push(customer);
    writeAll(customers);
    return customer;
};

const update = (id, data) => {
    const customers = readAll();
    const index = customers.findIndex(c => c.id === id);
    if (index === -1) return undefined;
    customers[index] = { ...customers[index], ...clean({ ...customers[index], ...data }) };
    writeAll(customers);
    return customers[index];
};

const remove = (id) => {
    const customers = readAll();
    const index = customers.findIndex(c => c.id === id);
    if (index === -1) return false;
    customers.splice(index, 1);
    writeAll(customers);
    return true;
};

module.exports = { validate, findAll, findById, create, update, remove };
