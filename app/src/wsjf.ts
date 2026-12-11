export type WsjfValues = {
  value: number
  criticality: number
  risk: number
  size: number
}

export function calculateWsjf({ value, criticality, risk, size }: WsjfValues): number {
  if (size <= 0) return 0
  return (value + criticality + risk) / size
}
