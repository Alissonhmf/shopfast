const { applyCoupon } = require("../src/couponService");

describe("CouponService", () => {
  test("BLACK50 aplica 50% de desconto", () => {
    const result = applyCoupon("BLACK50", 2000);
    expect(result.valid).toBe(true);
    expect(result.finalAmount).toBe(1000);
  });

  test("cupom inválido não gera desconto", () => {
    const result = applyCoupon("FAKE99", 2000);
    expect(result.valid).toBe(false);
    expect(result.finalAmount).toBe(2000);
  });

  test("código em minúsculas é aceito", () => {
    const result = applyCoupon("black50", 200);
    expect(result.valid).toBe(true);
  });
});
