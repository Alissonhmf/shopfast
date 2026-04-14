const { dispatchOrder } = require("../src/orderDispatch");

describe("OrderDispatch", () => {
  // Reprodução exata do incidente da Black Friday
  test("saldo zerado com cupom válido NÃO deve despachar", () => {
    const result = dispatchOrder({
      orderId: "BF-001",
      amount: 2000,
      couponCode: "BLACK50",
      balance: 0,           // cartão sem saldo
      gatewayToken: "",     // gateway não confirmou
    });
    expect(result.dispatched).toBe(false);
  });

  test("saldo insuficiente bloqueia o despacho", () => {
    const result = dispatchOrder({
      orderId: "BF-002",
      amount: 2000,
      couponCode: "BLACK50", // finalAmount = 1000
      balance: 100,          // saldo cobre apenas R$100
      gatewayToken: "TOKEN-XYZ",
    });
    expect(result.dispatched).toBe(false);
  });

  test("saldo suficiente + gateway confirmado = despacho autorizado", () => {
    const result = dispatchOrder({
      orderId: "OK-001",
      amount: 2000,
      couponCode: "BLACK50",
      balance: 1500,
      gatewayToken: "TOKEN-VALID",
    });
    expect(result.dispatched).toBe(true);
    expect(result.charged).toBe(1000);
  });
});
