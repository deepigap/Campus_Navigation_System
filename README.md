# Campus Navigation Backend

PHP API with MySQL for the Campus Navigation project.

## Setup (Windows)

- Ensure XAMPP is installed and Apache + MySQL are running.
- Open a terminal in `backend/`.
- Run the database setup script:

```powershell
php setup_database.php
```

This will create the `campus_navigation` database and all required tables.

## API Overview

Base URL: `/api`

- Auth
  - POST `/auth/signup` { name, email, password }
  - POST `/auth/login` { email, password }
  - GET `/auth/me` Bearer token

- Events
  - GET `/events`
  - GET `/events/:id`
  - POST `/events` (admin, Bearer) { name, venue, date, time, duration, description?, capacity?, organizer? }
  - PUT `/events/:id` (admin)
  - DELETE `/events/:id` (admin)

- Locations
  - GET `/locations`

- Navigation
  - POST `/navigation/log_search` { username, search_query }
  - POST `/navigation/log_history` { username, start_point, end_point, duration }
  - POST `/navigation/log_coordinates` { username, latitude, longitude }
  - GET `/navigation/get_history?username=` 
  - GET `/navigation/get_coordinates?username=`

- Activity Logging
  - POST `/log_activity` { username, activity }

## Notes

- Default admin accounts are seeded:
  - `admin@campus.com` / `admin123`
  - `test@gmail.com` / `admin123`
- Database connection settings are in `config.php`
- JWT secret is defined in `config.php`
