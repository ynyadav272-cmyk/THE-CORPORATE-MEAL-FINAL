package com.corporatemeal.subscription;

import com.corporatemeal.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/plans")
@RequiredArgsConstructor
public class PlanController {

    private final PlanRepository planRepository;

    @GetMapping
    public ApiResponse<List<Plan>> list() {
        return ApiResponse.ok(planRepository.findByIsActiveTrue());
    }
}
