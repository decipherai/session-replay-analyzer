export type ErrorData = {
  timestamp: number;
  data: any;
};

export type NavigationResult = {
  /** The timestamp to navigate the player to */
  timestamp: number;
  /** Whether the target timestamp was during an inactivity period */
  isInactivityPeriod: boolean;
  /** The offset from the original target timestamp (0 if exact match found) */
  offsetMs: number;
};
