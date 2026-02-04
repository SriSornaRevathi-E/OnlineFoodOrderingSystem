# 🚀 QUICK START GUIDE - Food Delivery App

## ⚡ Get Started in 5 Minutes!

### Step 1: Install Prerequisites (if not already installed)
- ☕ Java 17+ - https://www.oracle.com/java/technologies/downloads/
- 🟢 Node.js 14+ - https://nodejs.org/
- 🐬 MySQL 8+ - https://dev.mysql.com/downloads/
- 📦 Maven 3.6+ - https://maven.apache.org/download.cgi

### Step 2: Setup Database (30 seconds)
```bash
# Open MySQL and run:
CREATE DATABASE food_delivery_db;
```

**Important:** Update your MySQL credentials in:
`backend/src/main/resources/application.properties`

Change these lines:
```properties
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### Step 3: Start Backend (2 minutes)
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

✅ Backend running on: http://localhost:8080

### Step 4: Start Frontend (1 minute)
**Open a NEW terminal:**
```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running on: http://localhost:3000

**Note:** You can also use `npm start` instead of `npm run dev` - both work!

### Step 5: Use the App! 🎉

1. Browser automatically opens http://localhost:3000
2. Click **"Sign Up"**
3. Choose your role:
   - 👤 **Customer** - Browse and order food
   - 🏪 **Hotel Owner** - Add food items and view payments
4. Fill in your details
5. Start using the app!

---

## 🎯 What Can You Do?

### As a Customer:
1. Browse delicious food items
2. Filter by category (Veg/Non-Veg/Snacks)
3. Add items to cart
4. Adjust quantities
5. **NEW: Enter delivery information (Name, Phone, Address)**
6. Choose payment method
7. Place order

### As a Hotel Owner:
1. Add new food items with details
2. Delete food items
3. View all orders
4. **NEW: See customer delivery details (Name, Phone, Address)**
5. Track payments
6. See total revenue

---

## 🐛 Quick Troubleshooting

**Backend won't start?**
- Check MySQL is running
- Verify database credentials in application.properties

**Frontend won't start?**
- Make sure backend is running first
- Check Node.js is installed: `node -v`

**Can't login?**
- Sign up first to create an account
- Check console for error messages

---

## 📚 Need More Help?

- Read the main [README.md](README.md)
- Check [Backend README](backend/README.md)
- Check [Frontend README](frontend/README.md)

---

## 🎉 You're Ready!

Congratulations! Your food delivery app is now running. 

**Test Accounts to Create:**
- Customer: customer@test.com / password123
- Owner: owner@test.com / password123

**Happy Coding! 🚀**
