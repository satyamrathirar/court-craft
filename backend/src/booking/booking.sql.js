export const COURT_AVAILABILITY_SQL = `
SELECT 1
FROM bookings
WHERE court_id = ?
  AND date = ?
  AND status = 'CONFIRMED'
  AND NOT (
    end_hour <= ?
    OR start_hour >= ?
  )
LIMIT 1
`;

export const COACH_AVAILABILITY_SQL = `
SELECT 1
FROM bookings
WHERE coach_id = ?
  AND date = ?
  AND status = 'CONFIRMED'
  AND NOT (
    end_hour <= ?
    OR start_hour >= ?
  )
LIMIT 1
`;

export const EQUIPMENT_USAGE_SQL = `
SELECT SUM(be.quantity) AS used
FROM booking_equipment be
JOIN bookings b ON b.id = be.booking_id
WHERE be.equipment_id = ?
  AND b.date = ?
  AND b.status = 'CONFIRMED'
  AND NOT (
    b.end_hour <= ?
    OR b.start_hour >= ?
  )
`;

export const GET_ALL_BOOKINGS_SQL = `
SELECT
  b.id,
  b.date,
  b.start_hour,
  b.end_hour,
  b.total_price,
  b.status,
  c.name AS court_name,
  c.type AS court_type,
  co.name AS coach_name
FROM bookings b
JOIN courts c ON c.id = b.court_id
LEFT JOIN coaches co ON co.id = b.coach_id
ORDER BY b.created_at DESC
`;

export const CANCEL_BOOKING_SQL = `
UPDATE bookings
SET status = 'CANCELLED'
WHERE id = ?
  AND status = 'CONFIRMED'
`;

export const COACH_SCHEDULE_SQL = `
SELECT 1
FROM coach_availability
WHERE coach_id = ?
  AND day_of_week = ?
  AND start_hour <= ?
  AND end_hour >= ?
LIMIT 1
`;
