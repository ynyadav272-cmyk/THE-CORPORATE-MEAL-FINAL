package com.corporatemeal.subscription;

import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

/**
 * Nightly demand forecast (PDF Phase 5).
 *
 * Runs every evening at 20:00 IST. Calculates next-day meal counts per
 * (office, meal_id) based on active subscriptions and skip dates.
 *
 * <p>Production version will:
 * <ul>
 *   <li>Roll up meal counts → ingredient totals</li>
 *   <li>Persist snapshot to {@code daily_forecasts} table</li>
 *   <li>Send locked spec to kitchen via email + WhatsApp (Twilio)</li>
 *   <li>Apply 5% buffer, min 3 / max 15 surplus per office</li>
 * </ul>
 *
 * Stub implementation for the starter — log only.
 */
@Service
@RequiredArgsConstructor
public class DemandForecastService {

    private static final Logger log = LoggerFactory.getLogger(DemandForecastService.class);

    private final SubscriptionRepository subscriptionRepository;

    /** Cron: every day at 20:00 server time. */
    @Scheduled(cron = "0 0 20 * * *")
    public void runNightlyForecast() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);
        List<Subscription> activeTomorrow = subscriptionRepository.findActiveOn(tomorrow);

        log.info("[DemandForecast] {} — active subscriptions for tomorrow: {}",
                tomorrow, activeTomorrow.size());

        // TODO: group by (office, meal_id), apply buffer, write to daily_forecasts,
        // notify kitchen with the locked spec.

        // For now, log the count and let the founder run this manually until
        // automated kitchen integration is built.
    }

    /** Manual trigger for testing — exposes the same logic without waiting for cron. */
    public ForecastSummary forecastFor(LocalDate date) {
        List<Subscription> active = subscriptionRepository.findActiveOn(date);
        int totalMeals = active.size(); // 1 meal/day default — refine when meals_per_day > 1
        return new ForecastSummary(date, active.size(), totalMeals);
    }

    public record ForecastSummary(LocalDate date, int activeSubscriptions, int totalMeals) {}
}
