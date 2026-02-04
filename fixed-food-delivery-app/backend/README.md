# Food Delivery Application - Backend

## 🚀 Spring Boot Backend with JWT Authentication

This is the backend service for the Food Delivery Application built with Spring Boot, MySQL, and JWT authentication.

## 📋 Prerequisites

Before running the backend, ensure you have:

- **Java 17** or higher installed
- **Maven 3.6+** installed
- **MySQL 8.0+** installed and running
- **Git** (optional, for version control)

## 🛠️ Technology Stack

- **Spring Boot 3.1.5** - Main framework
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - Database operations
- **MySQL** - Database
- **JWT (JSON Web Tokens)** - Authentication tokens
- **Lombok** - Reduce boilerplate code
- **Maven** - Dependency management

## 📁 Project Structure

```
backend/
├── src/
│   └── main/
│       ├── java/com/fooddelivery/
│       │   ├── config/            # Security configuration
│       │   ├── controller/        # REST endpoints
│       │   ├── dto/              # Data Transfer Objects
│       │   ├── entity/           # Database entities
│       │   ├── repository/       # Database repositories
│       │   ├── security/         # JWT utilities & filters
│       │   ├── service/          # Business logic
│       │   └── FoodDeliveryApplication.java
│       └── resources/
│           └── application.properties
└── pom.xml
```

## ⚙️ Configuration

### Step 1: Configure MySQL Database

1. Open MySQL and create the database (or let Spring Boot create it automatically):
```sql
CREATE DATABASE food_delivery_db;
```

2. Update `src/main/resources/application.properties` with your MySQL credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/food_delivery_db?createDatabaseIfNotExist=true
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

**Default credentials in the file:**
- Username: `root`
- Password: `root`

### Step 2: JWT Configuration

The JWT secret key is already configured in `application.properties`. You can change it if needed:
```properties
jwt.secret=YOUR_SECRET_KEY
jwt.expiration=86400000  # 24 hours in milliseconds
```

## 🏃 Running the Application

### Method 1: Using Maven

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Method 2: Using Java directly

```bash
cd backend
mvn clean package
java -jar target/food-delivery-backend-1.0.0.jar
```

The backend will start on **http://localhost:8080**

## 📡 API Endpoints

### Authentication Endpoints (Public)

#### 1. Sign Up
```
POST /api/auth/signup
Content-Type: application/json

{
  "email": "customer@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "CUSTOMER"  // or "OWNER"
}

Response: {
  "token": "jwt_token",
  "email": "customer@example.com",
  "name": "John Doe",
  "role": "CUSTOMER",
  "userId": 1
}
```

#### 2. Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "customer@example.com",
  "password": "password123"
}

Response: {
  "token": "jwt_token",
  "email": "customer@example.com",
  "name": "John Doe",
  "role": "CUSTOMER",
  "userId": 1
}
```

### Customer Endpoints (Requires CUSTOMER role)

#### 3. Get All Food Items
```
GET /api/customer/food
Authorization: Bearer <jwt_token>
```

#### 4. Get Food Items by Category
```
GET /api/customer/food/category/{category}
Authorization: Bearer <jwt_token>

Categories: VEG, NON_VEG, SNACKS
```

#### 5. Create Order
```
POST /api/customer/order
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "items": [
    {
      "foodItemId": 1,
      "quantity": 2
    }
  ],
  "paymentMethod": "CASH"
}
```

#### 6. Get User Orders
```
GET /api/customer/orders
Authorization: Bearer <jwt_token>
```

### Owner Endpoints (Requires OWNER role)

#### 7. Add Food Item
```
POST /api/owner/food
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "Chicken Biryani",
  "description": "Delicious chicken biryani with spices",
  "price": 299.00,
  "category": "NON_VEG",
  "imageUrl": "https://example.com/image.jpg"
}
```

#### 8. Get All Food Items
```
GET /api/owner/food
Authorization: Bearer <jwt_token>
```

#### 9. Delete Food Item
```
DELETE /api/owner/food/{id}
Authorization: Bearer <jwt_token>
```

#### 10. Get All Orders (Payment Details)
```
GET /api/owner/orders
Authorization: Bearer <jwt_token>
```

## 🔐 Security Features

1. **JWT Authentication**: Secure token-based authentication
2. **Password Encryption**: BCrypt password hashing
3. **Role-Based Access Control**: Separate endpoints for CUSTOMER and OWNER
4. **CORS Configuration**: Configured for frontend on port 3000
5. **Stateless Sessions**: No server-side session storage

## 🗄️ Database Schema

The application uses the following tables (auto-created by JPA):

1. **users** - Stores user information
2. **food_items** - Stores food item details
3. **orders** - Stores order information
4. **order_items** - Stores individual items in each order

## 🧪 Testing the API

You can test the API using:

1. **Postman** - Import the endpoints and test
2. **cURL** - Command line testing
3. **Frontend Application** - React app provided

### Sample cURL Commands

**Sign Up:**
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User",
    "role": "CUSTOMER"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## 🐛 Troubleshooting

### Common Issues:

1. **Database Connection Error**
   - Verify MySQL is running
   - Check database credentials in application.properties
   - Ensure database exists

2. **Port Already in Use**
   - Change server port in application.properties:
   ```properties
   server.port=8081
   ```

3. **JWT Token Errors**
   - Ensure token is passed in Authorization header
   - Format: `Bearer <token>`
   - Check token expiration

4. **Maven Build Errors**
   - Run `mvn clean install -U` to update dependencies
   - Check Java version: `java -version`

## 📝 Notes

- Default JWT token expiration: 24 hours
- All passwords are encrypted using BCrypt
- CORS is enabled for http://localhost:3000
- Tables are auto-created on application startup

## 🔄 Development Mode

For development, the application uses:
- `spring.jpa.hibernate.ddl-auto=update` - Auto-update database schema
- `spring.jpa.show-sql=true` - Show SQL queries in console

## 📞 Support

If you encounter any issues:
1. Check the console logs for error messages
2. Verify all configurations
3. Ensure all dependencies are installed
4. Check MySQL is running and accessible

---

**Happy Coding! 🚀**
