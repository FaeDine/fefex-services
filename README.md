# FEF Exercise #9: Angular + REST

A customer manager (list, details, create, edit, delete). Right now the Angular app (`RESTClient`) uses **fake data** stored in the browser. Your job is to make it talk to a real REST API (`RESTServer`).

## Run it

Two terminals. Do the `npm install` in **both** folders once.

```bash
# terminal 1: the API
cd RESTServer
npm install
npm run dev          # http://localhost:1337/api/customers

# terminal 2: the Angular app
cd RESTClient
npm install
ng serve             # http://localhost:4200
```

`npm run reset` (in `RESTServer`) puts the 7 starting customers back.

## What to do

You only change **two files** in `RESTClient/src/app/`. Search for `TODO 6.1`.

| File | Task |
|---|---|
| `app-module.ts` | register `provideHttpClient()` |
| `services/customer.ts` | inject `HttpClient`, add an `API_URL`, then replace each method's mock code with a real call |

| Method | HTTP call | Address |
|---|---|---|
| `getCustomers()` | GET | `/api/customers` |
| `getCustomer(id)` | GET | `/api/customers/:id` |
| `createCustomer(customer)` | POST | `/api/customers` |
| `updateCustomer(customer)` | PATCH | `/api/customers/:id` |
| `deleteCustomer(id)` | DELETE | `/api/customers/:id` |

You do **not** need to change any component, template or the server.

## How you know it works

- Create a customer, reload the page: it is **still there**.
- Create a customer with a 2-letter first name: you see the server's error message.
- Delete a customer, restart the server: it is still gone.
- `ng build` runs with no errors.

## Submit

Comment your code the way you do for other exercises. Submit your GitHub repo link and add the instructor as a contributor.
