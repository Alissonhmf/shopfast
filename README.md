# ShopFast · SQAP — Plano de Garantia de Qualidade
**Norma:** IEEE 730 · **Versão:** 1.0

---

## A. Política do Quality Gate (IEEE 730)

Duas regras automatizadas que impediriam o desastre da Black Friday:

**GATE-01 — Validação financeira obrigatória antes do despacho**
Nenhum pedido avança para `DISPATCHED` sem que `validatePayment()` retorne aprovado. Enforcement: o pipeline de CI executa os testes do módulo financeiro com cobertura mínima de 100%. Build quebrado = merge bloqueado.

**GATE-02 — UI não é fonte de verdade financeira**
A barra verde na tela é apenas feedback visual. O valor do desconto deve ser calculado e retornado pela camada de serviço, nunca lido do estado da interface. Enforcement: lint estático bloqueia imports de UI dentro de módulos de serviço.

---

## B. Sumário Executivo — Matriz de Risco (P×I)

| Risco | Probabilidade | Impacto | Nível |
|---|:---:|:---:|:---:|
| Despacho sem validação de saldo | Alta | Crítico | 🔴 CRÍTICO |
| UI como fonte de verdade do desconto | Média | Crítico | 🟠 ALTO |

O incidente da Black Friday materializou o risco crítico: o sistema despachou produtos sem confirmar o pagamento real, porque a aprovação visual do cupom (barra verde) foi tratada como confirmação financeira. Isso violou diretamente o pilar de **Adequação Funcional** da ISO 25010 e disparou o **Change Failure Rate** (métrica DORA).

O SQAP documentado atua na origem: os Quality Gates automatizados no CI/CD impedem que código sem validação financeira chegue à `main`. Isso transforma a qualidade de um esforço individual em uma **regra de processo**, reduzindo o CFR independente de quem escreve o código.

---

## Estrutura

```
shopfast/
├── src/
│   ├── couponService.js       # lógica de cupom (Clean Code, isolada da UI)
│   └── orderDispatch.js       # despacho com validação obrigatória
└── tests/
    ├── coupon.test.js
    └── dispatch.test.js
```
