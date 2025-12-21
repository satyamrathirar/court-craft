-- Seed Data for CourtCraft
-- This file initializes minimal demo data required to run the system

-- Courts (2 Indoor, 2 Outdoor)
INSERT INTO courts (id, name, type, is_active) VALUES
(1, 'Court 1', 'INDOOR', 1),
(2, 'Court 2', 'INDOOR', 1),
(3, 'Court 3', 'OUTDOOR', 1),
(4, 'Court 4', 'OUTDOOR', 1);

-- Equipment Inventory
INSERT INTO equipment (id, name, price_per_hour, total_quantity, is_active) VALUES
(1, 'Badminton Racket', 100, 10, 1),
(2, 'Badminton Shoes', 150, 6, 1);

-- Coaches
INSERT INTO coaches (id, name, hourly_rate, is_active) VALUES
(1, 'Rahul', 700, 1),
(2, 'Amit', 800, 1),
(3, 'Suresh', 600, 1);

-- Coach Availability (weekly recurring)
-- day_of_week: 1 = Monday ... 7 = Sunday
INSERT INTO coach_availability (coach_id, day_of_week, start_hour, end_hour) VALUES
(1, 1, 18, 21),
(1, 3, 18, 21),
(1, 5, 18, 21),
(2, 6, 10, 14),
(2, 7, 10, 14),
(3, 2, 7, 11),
(3, 4, 7, 11);

-- Pricing Rules
INSERT INTO pricing_rules
(name, rule_type, condition_json, modifier_type, modifier_value, is_active)
VALUES
('Peak Hours', 'TIME', '{"startHour":18,"endHour":21}', 'MULTIPLIER', 1.50, 1),
('Weekend', 'DAY', '{"days":[6,7]}', 'MULTIPLIER', 1.30, 1),
('Indoor Court Premium', 'RESOURCE', '{"courtType":"INDOOR"}', 'FLAT', 200, 1);
