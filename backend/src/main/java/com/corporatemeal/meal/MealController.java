package com.corporatemeal.meal;

import com.corporatemeal.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/meals")
@RequiredArgsConstructor
public class MealController {

    private final MealRepository mealRepository;

    @GetMapping
    public ApiResponse<List<Meal>> list(
            @RequestParam(required = false) String tier,
            @RequestParam(required = false) String category) {
        String t = tier == null ? null : tier.toUpperCase();
        String c = category == null ? null : category.toUpperCase();

        List<Meal> meals;
        if (c != null && t != null) {
            meals = mealRepository.findByCategoryAndTierAndIsActiveTrue(c, t);
        } else if (c != null) {
            meals = mealRepository.findByCategoryAndIsActiveTrue(c);
        } else if (t != null) {
            meals = mealRepository.findByTierAndIsActiveTrue(t);
        } else {
            meals = mealRepository.findByIsActiveTrue();
        }
        return ApiResponse.ok(meals);
    }

    @GetMapping("/{id}")
    public ApiResponse<Meal> get(@PathVariable Long id) {
        return ApiResponse.ok(mealRepository.findById(id).orElseThrow(
                () -> new jakarta.persistence.EntityNotFoundException("Meal " + id + " not found")
        ));
    }
}
