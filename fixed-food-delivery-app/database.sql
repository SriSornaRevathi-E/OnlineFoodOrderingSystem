-- Food Delivery Application Database Setup
-- Create database
CREATE DATABASE IF NOT EXISTS food_delivery_db;
USE food_delivery_db;

-- The tables will be automatically created by Spring Boot JPA
-- But here's the schema for reference:

-- Users table
-- CREATE TABLE users (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     email VARCHAR(255) NOT NULL UNIQUE,
--     password VARCHAR(255) NOT NULL,
--     name VARCHAR(255) NOT NULL,
--     role VARCHAR(50) NOT NULL,
--     INDEX idx_email (email)
-- );

-- Food Items table
-- CREATE TABLE food_items (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(255) NOT NULL,
--     description TEXT NOT NULL,
--     price DECIMAL(10, 2) NOT NULL,
--     category VARCHAR(50) NOT NULL,
--     image_url VARCHAR(500),
--     INDEX idx_category (category)
-- );

-- Orders table
-- CREATE TABLE orders (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     user_id BIGINT NOT NULL,
--     total_amount DECIMAL(10, 2) NOT NULL,
--     order_date DATETIME NOT NULL,
--     payment_status VARCHAR(50) NOT NULL,
--     payment_method VARCHAR(50) NOT NULL,
--     customer_name VARCHAR(255) NOT NULL,
--     customer_phone VARCHAR(20) NOT NULL,
--     delivery_address TEXT NOT NULL,
--     FOREIGN KEY (user_id) REFERENCES users(id),
--     INDEX idx_user_id (user_id),
--     INDEX idx_order_date (order_date)
-- );

-- Order Items table
-- CREATE TABLE order_items (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     order_id BIGINT NOT NULL,
--     food_item_id BIGINT NOT NULL,
--     quantity INT NOT NULL,
--     price DECIMAL(10, 2) NOT NULL,
--     FOREIGN KEY (order_id) REFERENCES orders(id),
--     FOREIGN KEY (food_item_id) REFERENCES food_items(id)
-- );

-- Sample data for testing (optional)
-- INSERT INTO users (email, password, name, role) VALUES 
-- ('customer@test.com', '$2a$10$examplehash', 'Test Customer', 'CUSTOMER'),
-- ('owner@test.com', '$2a$10$examplehash', 'Test Owner', 'OWNER');

-- Note: The password should be BCrypt hashed
-- You can create users through the signup endpoint
