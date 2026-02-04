package com.fooddelivery.controller;

import com.fooddelivery.dto.FoodItemRequest;
import com.fooddelivery.entity.FoodItem;
import com.fooddelivery.entity.Order;
import com.fooddelivery.entity.User;
import com.fooddelivery.service.FoodService;
import com.fooddelivery.service.OrderService;
import com.fooddelivery.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/owner")
@CrossOrigin(origins = "http://localhost:3000")
public class OwnerController {
    
    @Autowired
    private FoodService foodService;
    
    @Autowired
    private OrderService orderService;
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/food")
    public ResponseEntity<?> addFoodItem(@RequestBody FoodItemRequest request) {
        try {
            FoodItem foodItem = foodService.addFoodItem(request);
            return ResponseEntity.ok(foodItem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/food")
    public ResponseEntity<List<FoodItem>> getAllFoodItems() {
        return ResponseEntity.ok(foodService.getAllFoodItems());
    }
    
    @DeleteMapping("/food/{id}")
    public ResponseEntity<?> deleteFoodItem(@PathVariable Long id) {
        try {
            foodService.deleteFoodItem(id);
            return ResponseEntity.ok("Food item deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
    
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
    
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStatistics() {
        Map<String, Object> stats = new HashMap<>();
        List<Order> orders = orderService.getAllOrders();
        List<User> users = userService.getAllUsers();
        
        stats.put("totalOrders", orders.size());
        stats.put("totalUsers", users.size());
        stats.put("totalRevenue", orders.stream()
            .mapToDouble(Order::getTotalAmount)
            .sum());
        stats.put("totalCustomers", users.stream()
            .filter(u -> u.getRole() == User.Role.CUSTOMER)
            .count());
        
        return ResponseEntity.ok(stats);
    }
}
