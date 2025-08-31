export function b2_reducer_variants({ state, action }) {
  function b2_reducer1(state, action) {
    switch (action.type) {
      case "btn1":
        return { text: "btn1" };
      case "btn2":
        return { text: "btn2" };
      case "btn3":
        return { text: "btn3" };
      case "btn4":
        return { text: "btn4" };
      case "btn5":
        return { text: "btn5" };
      default:
        return state;
    }
  }
}
