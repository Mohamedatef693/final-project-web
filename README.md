# Recipe Sharing (MMD 302 - Project 7)

## Idea
A recipe website where visitors browse recipes, rate them and leave reviews, and the admin manages recipes, categories and reviews.
Built with HTML, CSS, JavaScript (front end), Node.js + Express (back end) and MySQL (database).

## Team members and roles
| Member | Role |
|--------|------|
| Ahmed Salman | Backend: Express server, middleware, 404 handling, and recipes and ingredients routes |
| Yara El-Sayed (يارا السيد) | Backend: reviews, categories and messages routes, and `GET /stats` |
| Noran Mohamed | Database and styling: `database/schema.sql`, `backend/db.js`, CSS files, admin reviews and admin messages pages, and about page |
| Demiana Amir (دميانه امير) | User pages: `index`, `recipes`, `recipe`, `rate`, `my-reviews`, and `common.js`, including the servings control and fetch requests |
| Mohamed Abdelnaby (محمد عبدالنبي, team leader) | Admin pages: dashboard, recipes and categories, and the Postman collection |
| Nobody | `README.md` (unassigned) |
## How to run
1. Install Node.js and XAMPP. Start MySQL from the XAMPP control panel (Apache is not needed).
2. Create the database: open phpMyAdmin (http://localhost/phpmyadmin) -> **Import** -> choose `database/schema.sql` -> Go.
   (Or in a terminal: `mysql -u root < database/schema.sql`.)
3. Install and start the server:
   ```
   cd backend
   npm install
   npm start          # or: npm run dev   (nodemon restarts on every change)
   ```
4. Open the website: http://localhost:3000
   Admin side: http://localhost:3000/admin/ (its link is not in the user navigation bar).

If your MySQL has a password or another port, edit `backend/db.js` or set the environment variables
`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`.

## Folder structure
```
frontend/        user pages (index, recipes, recipe, rate, my-reviews, about) + css/ js/ images/
frontend/admin/  admin pages (dashboard, recipes, reviews, categories, messages)
backend/         index.js (server, routes, middleware), db.js (MySQL connection), package.json
database/        schema.sql (CREATE TABLE + sample INSERT rows)
postman/         collection.json (all endpoints)
```

## Database tables
`categories`, `recipes`, `ingredients`, `recipe_ingredients` (many-to-many), `reviews`, `messages`.
One category has many recipes; recipes and ingredients are many-to-many; one recipe has many reviews.

## API endpoints
- Recipes: `GET /recipes` (filters `?q= &category= &max_time= &min_rating=`), `GET /recipes/:id`, `POST /recipes`, `PUT /recipes/:id`, `DELETE /recipes/:id`
- Extra: `GET /recipes/:id/ingredients`
- Reviews: `GET /reviews` (`?search= &status=`), `GET /reviews/:id`, `POST /reviews`, `PATCH /reviews/:id/status`, `DELETE /reviews/:id`
- Categories: `GET /categories`, `POST /categories`, `PUT /categories/:id`, `DELETE /categories/:id`
- Messages: `GET /messages`, `POST /messages`, `PATCH /messages/:id`, `DELETE /messages/:id`
- Statistics: `GET /stats`
- Helper for the admin ingredient list: `GET /ingredients`, `POST /ingredients`
- Any other route: `404 {"error": "Route not found"}`

## Extra features
- User: servings control on the details page recalculates the ingredient amounts.
- Admin: add ingredients to a recipe from a list with amounts (many-to-many).

## Postman
Import `postman/collection.json` (variable `baseUrl = http://localhost:3000`) and run the collection with the server running.

## Public demo deployment (Railway)
The app can run as one Node.js service connected to a Railway MySQL service:

1. Create a Railway project and add a MySQL service named `MySQL`.
2. Deploy this GitHub repository as a Node.js service with root directory `/backend`.
3. Set the start command to `npm run db:init && npm start`.
4. Add these variables to the Node.js service, referencing the MySQL service:

   | Variable | Value |
   |----------|-------|
   | `PUBLIC_DEMO_MODE` | `true` |
   | `DB_HOST` | `${{MySQL.MYSQLHOST}}` |
   | `DB_PORT` | `${{MySQL.MYSQLPORT}}` |
   | `DB_USER` | `${{MySQL.MYSQLUSER}}` |
   | `DB_PASSWORD` | `${{MySQL.MYSQLPASSWORD}}` |
   | `DB_NAME` | `${{MySQL.MYSQLDATABASE}}` |

The first start initializes an empty database with the sample data. Public demo mode hides the admin pages, blocks admin-only endpoints and message submissions, and omits reviewer email addresses from public API responses. Local XAMPP behavior stays unchanged when `PUBLIC_DEMO_MODE` is unset.


## Images
Recipe photos are real photos from Wikimedia Commons, saved locally (works offline). See IMAGE_CREDITS.md.
