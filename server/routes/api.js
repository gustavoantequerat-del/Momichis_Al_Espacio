const express = require('express');
const router = express.Router();
const fs = require('fs');
const OpenAI = require('openai');

// ✅ Ruta original (no se toca)
router.get('/hello', (req, res) => {
  res.json({ message: 'Hola desde la ruta /api/hello' });
});

// 🔐 Inicializa OpenAI (asegúrate de tener tu clave en .env)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// 📄 Cargar el texto del archivo con las investigaciones (si existe)
let investigacionesText = '';
try {
  investigacionesText = fs.readFileSync('./server/data/investigaciones.txt', 'utf8');
} catch (error) {
  console.warn('⚠️ No se encontró el archivo investigaciones.txt. El chatbot usará contexto limitado.');
}

// 💬 Nueva ruta para el chatbot
router.post('/chat', async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Falta el mensaje del usuario.' });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Modelo rápido y económico de OpenAI
      messages: [
        {
          role: 'system',
          content:
            'Eres un chatbot educativo que responde preguntas basadas en tres investigaciones: microgravedad y medicina, observaciones de la ISS y sus impactos climáticos, y avances tecnológicos derivados del espacio. Explica de forma clara y natural.'
        },
        { role: 'system', content: investigacionesText },
        { role: 'user', content: message }
      ]
    });

    const reply = completion.choices[0].message.content;
    res.json({ response: reply });
  } catch (error) {
    console.error('❌ Error al comunicarse con OpenAI:', error);
    res.status(500).json({ error: 'Error al generar respuesta del chatbot.' });
  }
});

module.exports = router;
