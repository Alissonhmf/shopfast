// couponService.js — Clean Code: responsabilidade única, sem acoplamento com UI

const COUPONS = {
  BLACK50: { discount: 50, active: true },
  WELCOME10: { discount: 10, active: true },
};

function applyCoupon(code, amount) {
  const coupon = COUPONS[code.toUpperCase()];

  if (!coupon || !coupon.active) {
    return { valid: false, finalAmount: amount, reason: "Cupom inválido ou inativo" };
  }

  const finalAmount = amount - (amount * coupon.discount) / 100;

  return { valid: true, finalAmount: parseFloat(finalAmount.toFixed(2)), discount: coupon.discount };
}

module.exports = { applyCoupon };
