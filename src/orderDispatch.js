// orderDispatch.js — GATE-01 implementado: saldo validado ANTES do despacho

const { applyCoupon } = require("./couponService");

function dispatchOrder({ orderId, amount, couponCode, balance, gatewayToken }) {
  // Etapa 1: calcular valor final com cupom (se houver)
  const coupon = couponCode ? applyCoupon(couponCode, amount) : { valid: true, finalAmount: amount };
  const finalAmount = coupon.finalAmount;

  // Etapa 2: validar pagamento — ponto exato que estava ausente na Black Friday
  if (!gatewayToken || balance < finalAmount) {
    return {
      dispatched: false,
      reason: !gatewayToken
        ? "Gateway não confirmou pagamento"
        : `Saldo insuficiente (R$${balance} < R$${finalAmount})`,
    };
  }

  // Etapa 3: despachar somente após aprovação
  return { dispatched: true, orderId, charged: finalAmount };
}

module.exports = { dispatchOrder };
