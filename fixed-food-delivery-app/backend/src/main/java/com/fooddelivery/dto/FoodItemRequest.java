package com.fooddelivery.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FoodItemRequest {
    private String name;
    private String description;
    private Double price;
    private String category; // "VEG", "NON_VEG", "SNACKS"
    private String imageUrl;
}
