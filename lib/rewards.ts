export type Reward = {
  name: string;
  cost: number;
  emoji: string;
};

export const BEANS_PER_HOUR = 5;

export const REWARDS: Reward[] = [{ name: "travel stipend", cost: 5, emoji: "🚆" }];
