/**
 * Fixed weather content, written by hand and refreshed only when the owner asks for an update.
 * Every page reads from here so the day on Home and the five days on Week ahead stay in step.
 */

export interface DayForecast {
  /** Day name, for example "Friday". */
  day: string;
  /** Day and month, for example "13 June". */
  date: string;
  /** One short line of weather words. */
  words: string;
  /** High temperature in degrees Celsius. */
  high: number;
  /** Low temperature in degrees Celsius. */
  low: number;
}

export const site = {
  name: "Dhaka Weather",
  /** The address written on the Contact page and in the footer. */
  email: "hello@dhakaweather.com",
  issue: 142,
  coords: "23.81° N, 90.41° E",
} as const;

export interface TodayForecast {
  /** Full day and date the page was written for. */
  written: string;
  /** The headline: day, date, then one line of weather. */
  headline: string;
  high: number;
  low: number;
  rainChance: number;
  humidity: number;
  /** Two short sentences of advice. */
  advice: string;
}

export const today: TodayForecast = {
  written: "Thursday 12 June",
  headline: "Thursday 12 June: hot and humid, storms by late afternoon",
  high: 34,
  low: 27,
  rainChance: 70,
  humidity: 82,
  advice:
    "Carry a folding umbrella for the afternoon; storms tend to build after four and pass within the hour. Drink water before you set out, not only when you feel thirsty.",
};

/** The five days after the day written on Home, in order. */
export const weekAhead: DayForecast[] = [
  { day: "Friday", date: "13 June", words: "Heavy showers, clearing by evening", high: 33, low: 26 },
  { day: "Saturday", date: "14 June", words: "Overcast, a thunderstorm after lunch", high: 32, low: 26 },
  { day: "Sunday", date: "15 June", words: "Steady rain through the morning", high: 31, low: 25 },
  { day: "Monday", date: "16 June", words: "Hot and hazy, light winds", high: 35, low: 27 },
  { day: "Tuesday", date: "17 June", words: "Cloud building, rain by night", high: 33, low: 26 },
];

/** One sentence about what the week holds overall. */
export const weekSummary = "A wet week: storms on most afternoons.";
