export type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export function advance(step: Step, quantity: string, reject = false): Step {
  if (reject) return step === 2 ? 5 : step;
  if (step === 1 && !/^([1-9]|10)$/.test(quantity)) return 1;
  switch (step) {
    case 0:
      return 1;
    case 1:
      return 2;
    case 2:
      return 3;
    case 3:
      return Number(quantity) > 6 ? 6 : 4;
    default:
      return step;
  }
}
