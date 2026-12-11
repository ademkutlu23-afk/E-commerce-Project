export function setCart(cart) {
  return { type: "SET_CART", payload: cart };
}

export function setPayment(payment) {
  return { type: "SET_PAYMENT", payload: payment };
}

export function setAddress(address) {
  return { type: "SET_ADDRESS", payload: address };
}
