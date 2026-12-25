package com.corporatemeal.order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CartOrderItemRepository extends JpaRepository<CartOrderItem, Long> {
    List<CartOrderItem> findByOrderId(Long orderId);
    List<CartOrderItem> findByOrderIdIn(List<Long> orderIds);
}
