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
