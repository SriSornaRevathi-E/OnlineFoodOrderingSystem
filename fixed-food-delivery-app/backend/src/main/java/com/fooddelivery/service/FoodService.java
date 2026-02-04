package com.fooddelivery.service;

import com.fooddelivery.dto.FoodItemRequest;
import com.fooddelivery.entity.FoodItem;
import com.fooddelivery.repository.FoodItemRepository;
import com.fooddelivery.repository.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FoodService {
    
    @Autowired
    private FoodItemRepository foodItemRepository;
    
    @Autowired
    private OrderItemRepository orderItemRepository;
    
    public FoodItem addFoodItem(FoodItemRequest request) {
        FoodItem foodItem = new FoodItem();
        foodItem.setName(request.getName());
        foodItem.setDescription(request.getDescription());
        foodItem.setPrice(request.getPrice());
        foodItem.setCategory(FoodItem.Category.valueOf(request.getCategory()));
        foodItem.setImageUrl(request.getImageUrl());
        
        return foodItemRepository.save(foodItem);
    }
    
    public List<FoodItem> getAllFoodItems() {
        return foodItemRepository.findAll();
    }
    
    public List<FoodItem> getFoodItemsByCategory(String category) {
        return foodItemRepository.findByCategory(FoodItem.Category.valueOf(category));
    }
    
    @Transactional
    public void deleteFoodItem(Long id) {
        if (!foodItemRepository.existsById(id)) {
            throw new RuntimeException("Food item not found");
        }
        
        // Check if this food item is referenced in any orders
        boolean hasOrders = orderItemRepository.existsByFoodItemId(id);
        
        if (hasOrders) {
            throw new RuntimeException("Cannot delete food item. It has been ordered by customers. You can only delete items that have never been ordered.");
        }
        
        foodItemRepository.deleteById(id);
    }
    
    public FoodItem getFoodItemById(Long id) {
        return foodItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Food item not found"));
    }
}
