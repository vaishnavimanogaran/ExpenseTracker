const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const auth = require('../middleware/auth');

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { message: 'Too many requests, try again in a minute.' },
});

const callAI = async (messages) => {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'nvidia/nemotron-3.5-lightning:free',
      messages,
    }),
  });
  const data = await response.json();
  if (!response.ok || !data.choices) {
    console.error('OpenRouter error:', JSON.stringify(data));
    throw new Error(data.error?.message || 'AI service error');
  }
  return data.choices[0].message.content;
};

// POST /api/ai/advice  — budget tips based on spending data
router.post('/advice', limiter, auth, async (req, res, next) => {
  try {
    const { spent, budget, salary, byCat, currency } = req.body;
    const prompt = `You are a personal finance advisor. A user has the following monthly data:
- Salary: ${salary} ${currency}
- Monthly budget: ${budget} ${currency}
- Total spent this month: ${spent} ${currency}
- Spending by category: ${JSON.stringify(byCat)}

Give 3 short, specific, actionable tips to help them save money and stay within budget. Be concise and friendly.`;

    const reply = await callAI([{ role: 'user', content: prompt }]);
    res.json({ reply });
  } catch (err) {
    next(err);
  }
});

// POST /api/ai/chat  — conversational AI with history
router.post('/chat', limiter, auth, async (req, res, next) => {
  try {
    const { messages } = req.body; // array of { role, content }
    const system = {
      role: 'system',
      content: 'You are a helpful personal finance assistant for an expense tracker app called SpendWise. Help users with budgeting, saving, and spending questions. Keep answers concise and practical.',
    };
    const reply = await callAI([system, ...messages]);
    res.json({ reply });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
