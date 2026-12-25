package com.corporatemeal.meal;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MealRepository extends JpaRepository<Meal, Long> {
    List<Meal> findByIsActiveTrue();
    List<Meal> findByTierAndIsActiveTrue(String tier);
    List<Meal> findByCategoryAndIsActiveTrue(String category);
    List<Meal> findByCategoryAndTierAndIsActiveTrue(String category, String tier);
}
