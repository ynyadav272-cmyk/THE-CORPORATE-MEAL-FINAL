package com.corporatemeal.subscription;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {

    List<Subscription> findByUserIdAndStatus(Long userId, String status);

    @Query("""
        SELECT s FROM Subscription s
        WHERE s.status = 'ACTIVE'
          AND s.startDate <= :date AND s.endDate >= :date
    """)
    List<Subscription> findActiveOn(@Param("date") LocalDate date);
}
