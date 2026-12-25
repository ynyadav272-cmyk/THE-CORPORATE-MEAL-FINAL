package com.corporatemeal.subscription;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "plans")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class Plan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String tier;

    @Column(name = "duration_days")
    private Integer durationDays;

    @Column(name = "meals_per_day")
    private Integer mealsPerDay;

    @Column(nullable = false)
    private BigDecimal price;

    private String description;

    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;
}
