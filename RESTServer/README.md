# RESTServer

Small Express API that the Angular `RESTClient` talks to. Customers are kept in `data/customers.json`, so there is no database to install.

```bash
npm install
npm run dev      # http://localhost:1337 (restarts when you edit a file)
npm run reset    # put the 7 starting customers back
```

| Method | URL | What it does |
|---|---|---|
| GET | `/api/customers` | all customers |
| GET | `/api/customers/:id` | one customer (404 if missing) |
| POST | `/api/customers` | create (400 + array of messages if invalid) |
| PATCH | `/api/customers/:id` | update (400 / 404) |
| DELETE | `/api/customers/:id` | delete (404 if missing) |

Try it without Angular first: open `apitesting.http` in VS Code (REST Client extension) or use `curl http://localhost:1337/api/customers`.
