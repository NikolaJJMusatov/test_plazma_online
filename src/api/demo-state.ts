export const DEMO_STATES = [
  "received",
  "matching",
  "offer_ready",
  "fulfilling",
] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEFAULT_DEMO_STATE: DemoState = "matching";

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  received: "Заявка принята",
  matching: "Подбираем товары",
  offer_ready: "Предложение готово",
  fulfilling: "Оплачено, готовим отгрузку",
};

export function isDemoState(value: string): value is DemoState {
  return DEMO_STATES.includes(value as DemoState);
}

export function resolveDemoState(
  value: string | string[] | undefined,
): DemoState {
  const raw = Array.isArray(value) ? value[0] : value;

  if (raw && isDemoState(raw)) {
    return raw;
  }

  return DEFAULT_DEMO_STATE;
}

export function getDemoHref(state: DemoState): string {
  return `/?demo=${state}`;
}
