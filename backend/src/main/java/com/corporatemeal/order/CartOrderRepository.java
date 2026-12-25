package com.corporatemeal.order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartOrderRepository extends JpaRepository<CartOrder, Long> {
    List<CartOrder> findByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<CartOrder> findByIdAndUserId(Long id, Long userId);
}
