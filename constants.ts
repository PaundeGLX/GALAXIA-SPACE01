
import { Question, QuizTransition } from './types.ts';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Quando o mês termina, como normalmente você se sente em relação ao dinheiro?",
    type: 'single',
    options: [
      { id: 'A', text: "O dinheiro acaba antes do mês" },
      { id: 'B', text: "Pago tudo, mas não sobra nada" },
      { id: 'C', text: "Consigo pagar, mas fico apertado" },
      { id: 'D', text: "Tenho algum controlo e sobra um pouco" }
    ]
  },
  {
    id: 2,
    text: "Você sabe exatamente quanto gasta por mês somando energia, água e alimentação?",
    type: 'single',
    options: [
      { id: 'A', text: "Não faço ideia" },
      { id: 'B', text: "Tenho apenas uma noção" },
      { id: 'C', text: "Sei mais ou menos" },
      { id: 'D', text: "Sei exatamente, tudo anotado" }
    ],
    microReforco: "A maioria das famílias moçambicanas perde 2.000 a 5.000 MT por mês sem perceber."
  },
  {
    id: 3,
    text: "Quantas destas situações acontecem na sua casa?",
    type: 'checklist',
    checklistItems: [
      "Aparelhos ficam na tomada mesmo desligados",
      "Banhos longos são comuns",
      "Já jogou comida fora estragada",
      "Compra sem lista",
      "Usa produtos de limpeza caros",
      "Não controla pequenos gastos diários"
    ],
    options: [
      { id: 'A', text: "1–2 situações" },
      { id: 'B', text: "3–4 situações" },
      { id: 'C', text: "5–6 situações" }
    ],
    feedback: "Cada item desses representa dinheiro a sair silenciosamente da sua casa."
  },
  {
    id: 4,
    text: "Se você economizasse 3.000 MT por mês, isso faria diferença na sua família?",
    type: 'single',
    options: [
      { id: 'A', text: "Faria muita diferença" },
      { id: 'B', text: "Ajudaria bastante" },
      { id: 'C', text: "Seria útil" },
      { id: 'D', text: "Não faria diferença" }
    ]
  },
  {
    id: 5,
    text: "O que mais te impede de economizar hoje?",
    type: 'single',
    options: [
      { id: 'A', text: "Não sei por onde começar" },
      { id: 'B', text: "Falta disciplina" },
      { id: 'C', text: "Tudo parece caro" },
      { id: 'D', text: "Já tentei, mas não consegui manter" }
    ]
  },
  {
    id: 6,
    text: "Se existisse um método simples, testado por famílias em Moçambique, você aplicaria?",
    type: 'single',
    options: [
      { id: 'A', text: "Sim, imediatamente" },
      { id: 'B', text: "Sim, se fosse prático" },
      { id: 'C', text: "Talvez" },
      { id: 'D', text: "Não" }
    ]
  },
  {
    id: 7,
    text: "Você acredita que pequenas mudanças diárias podem gerar grandes resultados financeiros?",
    type: 'single',
    options: [
      { id: 'A', text: "Sim, com certeza" },
      { id: 'B', text: "Acho que sim" },
      { id: 'C', text: "Nunca pensei nisso" },
      { id: 'D', text: "Não acredito" }
    ]
  },
  {
    id: 8,
    text: "Hoje, a sua casa trabalha a favor ou contra o seu dinheiro?",
    type: 'single',
    options: [
      { id: 'A', text: "Totalmente contra" },
      { id: 'B', text: "Mais contra do que a favor" },
      { id: 'C', text: "Um pouco a favor" },
      { id: 'D', text: "Totalmente a favor" }
    ]
  }
];

export const TRANSITIONS: QuizTransition[] = [
  { afterQuestion: 3, message: "🔍 Já é possível identificar perdas invisíveis no seu orçamento..." },
  { afterQuestion: 5, message: "🚀 Estamos quase lá. Analisando seu perfil de economia..." },
  { afterQuestion: 7, message: "💡 Quase terminamos. A sua solução está a ser gerada..." }
];
