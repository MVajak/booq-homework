export interface Entity {
  id: string;
  name: string;
  currency: string; // e.g. "EUR", "GBP", "CHF"
  start_date: string; // ISO date
  end_date: string; // ISO date
  is_active: boolean;
}
