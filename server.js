const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.get("/", (req, res) => {
  res.send("Backend con Groq funcionando");
});

app.post("/chat", async (req, res) => {
  try {
    const mensaje = req.body.mensaje;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: mensaje }],
      model: "llama-3.3-70b-versatile"
    });

    res.json({
      respuesta: completion.choices[0].message.content
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      respuesta: "Error al consultar la IA"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor iniciado en puerto " + PORT);
});
