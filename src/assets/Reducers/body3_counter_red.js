export function b3CounterReducer(state, action) {
  switch (action.type) {
    case "inc":
      return Math.min(10, state + 1);
    case "dec":
      return Math.max(0, state - 1);
    case "set":
      return Math.max(0, Math.min(10, action.payload ?? 0));
    default:
      return state;
  }
}
