import { db } from "../db.js";

const BASE_COURT_PRICE = 500;

/**
 * Calculate final booking price
 */
export async function calculatePrice(input) {
  const duration = input.endHour - input.startHour;
  let price = Number(BASE_COURT_PRICE) * duration;

  const breakdown = [
    { label: "Base court price", amount: price }
  ];

  // Fetch active pricing rules
  const [rules] = await db.query(
    `SELECT * FROM pricing_rules WHERE is_active = true`
  );

  // Apply rules
  for (const rule of rules) {
    if (ruleApplies(rule, input)) {
        const modifierValue = Number(rule.modifier_value);

        if (rule.modifier_type === "MULTIPLIER") {
          const delta = price * (modifierValue - 1);
          price *= modifierValue;
          breakdown.push({ label: rule.name, amount: Math.round(delta) });
        } else {
          price += modifierValue;
          breakdown.push({ label: rule.name, amount: modifierValue });
        }
    }
  }

  // Equipment cost
  let equipmentTotal = 0;
  for (const eq of input.equipments || []) {
    equipmentTotal += eq.price * eq.qty;
  }
  if (equipmentTotal > 0) {
    price += equipmentTotal;
    breakdown.push({
      label: "Equipment",
      amount: equipmentTotal
    });
  }

  // Coach cost
  if (input.coach) {
    const coachCost = Number(input.coach.hourlyRate) * duration;
    price += coachCost;
    breakdown.push({
      label: "Coach",
      amount: coachCost
    });
  }

  return {
    total: Math.round(price),
    breakdown
  };
}

function ruleApplies(rule, input) {
    const condition = typeof rule.condition_json === "string" ? JSON.parse(rule.condition_json) : rule.condition_json;

    switch (rule.rule_type) {
      case "TIME":
        return (
          input.startHour < condition.end_hour &&
          input.endHour > condition.start_hour
        );
  
      case "DAY": {
        const day = new Date(input.date).getDay(); // 0 = Sunday
        const normalizedDay = day === 0 ? 7 : day;
        return condition.days.includes(normalizedDay);
      }
  
      case "RESOURCE":
        if (condition.court_type) {
          return input.court.type === condition.court_type;
        }
        return false;
  
      default:
        return false;
    }
}
  