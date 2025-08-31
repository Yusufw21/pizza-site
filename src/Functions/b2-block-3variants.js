export function b2_block_3variants({ state, action }) {
  function sizeReducer(state, action) {
    switch (action.type) {
      case "btn1":
        return { text: "btn1" };
      case "btn2":
        return { text: "btn2" };
      case "btn3":
        return { text: "btn3" };
      default:
        return state;
    }
  }
}
