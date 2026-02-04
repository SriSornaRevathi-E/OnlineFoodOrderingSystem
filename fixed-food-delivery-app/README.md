# 🍕 Food Delivery Application

A complete full-stack food delivery application with separate interfaces for Customers and Hotel Owners. Built with **React.js** (frontend) and **Spring Boot** (backend) with **MySQL** database and **JWT authentication**.

## 🌟 Features

### 👤 Customer Features
- ✅ Browse food items by category (Veg, Non-Veg, Snacks)
- ✅ View food details (name, description, price, image)
- ✅ Add items to cart with quantity selection
- ✅ Real-time price calculation
- ✅ **NEW: Enter delivery information (Name, Phone, Address)**
- ✅ Multiple payment methods (Cash, Card, UPI, Net Banking)
- ✅ Order confirmation and history

### 🏪 Hotel Owner Features
- ✅ Add new food items with details
- ✅ Delete food items
- ✅ View all food items
- ✅ **NEW: View customer delivery details (Name, Phone, Address)**
- ✅ View all payment details and orders
- ✅ Track customer orders
- ✅ Calculate total revenue
- ✅ View payment methods and order status

### 🔐 Authentication
- ✅ JWT-based authentication
- ✅ Secure password encryption (BCrypt)
- ✅ Role-based access control (Customer/Owner)
- ✅ Login and signup functionality
- ✅ Token-based session management

## 🛠️ Technology Stack

### Frontend
- **React.js 18** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling (Pure CSS, no external libraries)
- **JavaScript** (No TypeScript)

### Backend
- **Spring Boot 3.1.5** - Framework
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - ORM
- **JWT** - Token authentication
- **MySQL 8** - Database
- **Maven** - Build tool

## 📋 Prerequisites

Ensure you have the following installed:

- **Java 17** or higher - [Download](https://www.oracle.com/java/technologies/downloads/)
- **Node.js 14+** and npm - [Download](https://nodejs.org/)
- **MySQL 8+** - [Download](https://dev.mysql.com/downloads/)
- **Maven 3.6+** - [Download](https://maven.apache.org/download.cgi)
- **Git** (optional) - [Download](https://git-scm.com/)

## 🚀 Quick Start Guide

### Step 1: Setup MySQL Database

1. Start MySQL server
2. Create database:
```sql
CREATE DATABASE food_delivery_db;
```

3. Update database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### Step 2: Run Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies and run
mvn clean install
mvn spring-boot:run
```

Backend will start on **http://localhost:8080**

### Step 3: Run Frontend

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the application
npm run dev
```

Frontend will start on **http://localhost:3000**

**Note:** You can use either `npm run dev` or `npm start` - both commands work!

### Step 4: Start Using the App

1. Open **http://localhost:3000** in your browser
2. Click "Sign Up" to create an account
3. Choose role: **Customer** or **Hotel Owner**
4. Fill in your details and create account
5. Start using the app!

## 📁 Project Structure

```
food-delivery-app/
├── backend/                    # Spring Boot backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/fooddelivery/
│   │       │   ├── config/           # Security config
│   │       │   ├── controller/       # REST controllers
│   │       │   ├── dto/             # Data transfer objects
│   │       │   ├── entity/          # JPA entities
│   │       │   ├── repository/      # Data repositories
│   │       │   ├── security/        # JWT utilities
│   │       │   ├── service/         # Business logic
│   │       │   └── FoodDeliveryApplication.java
│   │       └── resources/
│   │           └── application.properties
│   ├── pom.xml
│   └── README.md
│
├── frontend/                   # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js             # Login/Signup
│   │   │   ├── CustomerDashboard.js # Customer UI
│   │   │   └── OwnerDashboard.js    # Owner UI
│   │   ├── services/
│   │   │   └── api.js               # API calls
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── README.md
│
├── database.sql               # SQL setup script
└── README.md                  # This file
```

## 🔑 Default Configuration

### Backend (application.properties)
```properties
Server Port: 8080
Database: food_delivery_db
MySQL Port: 3306
JWT Expiration: 24 hours
```

### Frontend
```properties
Server Port: 3000
API Base URL: http://localhost:8080/api
```

## 📱 Application Flow

### Customer Journey
1. **Login/Signup** → Select "Customer" role
2. **Browse Foods** → View all available items
3. **Filter by Category** → Veg, Non-Veg, or Snacks
4. **Add to Cart** → Select items and quantities
5. **Checkout** → Enter delivery information (Name, Phone, Address)
6. **Payment** → Choose payment method
7. **Confirm Order** → Complete purchase

### Owner Journey
1. **Login/Signup** → Select "Owner" role
2. **Add Foods** → Create new food items
3. **Manage Foods** → View and delete items
4. **View Payments** → See all orders and revenue
5. **Track Orders** → Monitor customer purchases

## 🎨 UI Features

- **Modern Design**: Beautiful gradient purple theme
- **Responsive**: Works on mobile, tablet, and desktop
- **Smooth Animations**: Hover effects and transitions
- **Color-Coded Categories**: Easy visual identification
- **Intuitive Navigation**: Simple and user-friendly
- **Real-time Updates**: Instant feedback on actions

## 📊 Database Schema

### Tables
1. **users** - User information (id, email, password, name, role)
2. **food_items** - Food details (id, name, description, price, category, imageUrl)
3. **orders** - Order information (id, userId, totalAmount, orderDate, paymentStatus, paymentMethod, customerName, customerPhone, deliveryAddress)
4. **order_items** - Order line items (id, orderId, foodItemId, quantity, price)

## 🔐 Security Features

- **Password Encryption**: BCrypt hashing
- **JWT Tokens**: Secure authentication
- **Role-Based Access**: Separate customer/owner endpoints
- **CORS Configuration**: Frontend-backend communication
- **Protected Routes**: Authentication required
- **Token Validation**: Automatic token verification

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login

### Customer
- `GET /api/customer/food` - Get all food items
- `GET /api/customer/food/category/{category}` - Get by category
- `POST /api/customer/order` - Create order
- `GET /api/customer/orders` - Get user orders

### Owner
- `POST /api/owner/food` - Add food item
- `GET /api/owner/food` - Get all food items
- `DELETE /api/owner/food/{id}` - Delete food item
- `GET /api/owner/orders` - Get all orders

## 🧪 Testing

### Test Accounts

Create these accounts for testing:

**Customer:**
```
Email: customer@test.com
Password: test123
Role: Customer
```

**Owner:**
```
Email: owner@test.com
Password: test123
Role: Owner
```

### Testing Tools
- **Postman** - API testing
- **Browser DevTools** - Frontend debugging
- **MySQL Workbench** - Database queries

## 🐛 Troubleshooting

### Backend Issues

**Problem:** Database connection error  
**Solution:** 
- Check MySQL is running
- Verify credentials in application.properties
- Ensure database exists

**Problem:** Port 8080 already in use  
**Solution:** 
- Change port in application.properties: `server.port=8081`
- Kill process using port 8080

### Frontend Issues

**Problem:** Cannot connect to backend  
**Solution:**
- Ensure backend is running on port 8080
- Check API_BASE_URL in api.js
- Verify CORS configuration

**Problem:** npm install fails  
**Solution:**
- Delete node_modules and package-lock.json
- Run `npm cache clean --force`
- Run `npm install` again

### Common Errors

**JWT Token Expired:**
- Logout and login again
- Token expires after 24 hours

**CORS Error:**
- Ensure backend CORS allows localhost:3000
- Check SecurityConfig.java

## 📚 Documentation

- [Backend README](backend/README.md) - Detailed backend documentation
- [Frontend README](frontend/README.md) - Detailed frontend documentation
- [Database Setup](database.sql) - SQL schema and setup

## 🔄 Development Workflow

1. **Backend Development:**
   - Make changes in Java files
   - Maven auto-compiles on save
   - Test with Postman

2. **Frontend Development:**
   - Make changes in React files
   - Browser auto-refreshes
   - Check browser console for errors

3. **Database Changes:**
   - Modify entity classes
   - Spring Boot auto-updates schema

## 🚀 Deployment

### Backend Deployment
```bash
cd backend
mvn clean package
java -jar target/food-delivery-backend-1.0.0.jar
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy the build/ folder to your hosting service
```

## 📝 Features Checklist

- ✅ JWT Authentication
- ✅ User Registration (Customer/Owner)
- ✅ User Login
- ✅ Browse Food Items
- ✅ Category Filtering (Veg/Non-Veg/Snacks)
- ✅ Add to Cart
- ✅ Cart Management (Add/Remove/Update Quantity)
- ✅ **NEW: Delivery Information Collection (Name, Phone, Address)**
- ✅ Payment Module with Multiple Methods
- ✅ Order Placement
- ✅ Owner: Add Food Items
- ✅ Owner: Delete Food Items
- ✅ Owner: View All Orders
- ✅ **NEW: Owner: View Customer Delivery Details**
- ✅ Owner: Payment Details & Revenue
- ✅ Responsive Design
- ✅ Clean UI
- ✅ Error Handling
- ✅ Form Validation

## 🎯 Future Enhancements

- Order tracking with status updates
- Customer reviews and ratings
- Image upload for food items
- Search functionality
- Order history for customers
- Edit food items
- Real-time notifications
- Multiple restaurants support
- Discount codes and offers

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review individual README files
3. Check console logs for errors
4. Verify all prerequisites are installed

## 🙏 Acknowledgments

Built with ❤️ using:
- React.js
- Spring Boot
- MySQL
- JWT

---

## 🎉 You're All Set!

The application is now ready to use. Enjoy building and customizing your food delivery platform!

**Happy Coding! 🚀**
