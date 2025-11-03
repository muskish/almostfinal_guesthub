# Backend Setup (Spring Boot + MongoDB)

Commands
- cd backend
- Build: mvn clean package
- Run (dev, port 8001): mvn spring-boot:run

Environment
- MongoDB (defaults work for local):
  - MONGO_URL (default: mongodb://localhost:27017)
  - DB_NAME (default: guesthub_db)
- JWT_SECRET recommended to set in all environments; a dev default exists.

API
- Auth: POST /api/auth/register, POST /api/auth/login, GET /api/auth/me
- Rooms: GET /api/rooms, GET /api/rooms/{id}, POST/PUT/DELETE (admin/management)
- Bookings: GET /api/bookings (role-aware), POST /api/bookings (guest allowed), DELETE /api/bookings/{id} (admin/management)

CORS
- Allowed origins include http://localhost:5173 (Vite), http://localhost:3000 and http://localhost:8080.

Frontend Integration
- In frontend, set VITE_API_BASE_URL to http://localhost:8001
- Example usage: fetch(`${import.meta.env.VITE_API_BASE_URL}/api/rooms`)

MongoDB Notes
- Local MongoDB: ensure mongod is running (port 27017).
- MongoDB Atlas: set MONGO_URL to your connection string; DB_NAME to a database name.
