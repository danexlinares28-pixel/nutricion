/**
 * Types & Interfaces for Danex's Nutrition, Supplement & Gym Buddy Assistant
 */

export interface SupplementItem {
  id: string;
  name: string;
  dose: string;
  purpose: string;
  details: string;
  timeOfDay: "Desayuno" | "Almuerzo" | "Noche";
  isOddDayOnly?: boolean;  // Vitamina D3+K2
  isEvenDayOnly?: boolean;
}

export type MealType = "Desayuno" | "Almuerzo" | "Media Tarde" | "Cena";

export interface MealOption {
  id: string;
  title: string;
  proteinSource: string;
  carbsSource: string;
  digestiveCare: string; // Gastritis note
  instructions: string;
  foodItems: string[];
}

export interface DayMealPlan {
  dayName: string; // e.g., "Lunes / Miércoles / Viernes"
  meals: {
    [key in MealType]: MealOption | MealOption[];
  };
}

export interface DailyLog {
  dateStr: string; // YYYY-MM-DD
  supplementsChecked: string[]; // Supplement IDs checked off for this day
  waterIntakeLiters: number; // current water state (goal is 2.5)
  gymCompleted: boolean;
  gymDetails?: {
    cardioMinutes: number; // Goal: 40 mins
    cardioIncline: number; // Goal: 10 incline
    didWeights: boolean; // 3-4x week
    notes?: string;
  };
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
  image?: string; // Base64 data URL for rendering in user chat history
}

export interface TravelSurvivalTip {
  id: string;
  title: string;
  cityContext: string;
  hotelFriendly: boolean;
  recommendation: string;
  prohibitedTriggers: string;
}
