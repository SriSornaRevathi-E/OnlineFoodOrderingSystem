-- SIMPLE Migration Script for Adding Delivery Information
-- Use this if the advanced script doesn't work

USE food_delivery_db;

-- Simple approach: Just try to add the columns
-- If they already exist, MySQL will give an error but it's harmless

ALTER TABLE orders ADD COLUMN customer_name VARCHAR(255) DEFAULT 'Not Provided';
ALTER TABLE orders ADD COLUMN customer_phone VARCHAR(20) DEFAULT 'Not Provided';
ALTER TABLE orders ADD COLUMN delivery_address TEXT DEFAULT 'Not Provided';

-- Check if it worked
DESCRIBE orders;
