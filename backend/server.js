import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const port = 3000;

const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
  console.error("ERRO CRÍTICO: A variável GROQ_API_KEY não foi encontrada.");
  console.log("Verifique seu arquivo .env e reinicie o servidor.");
  process.exit(1);
}
console.log("Chave da Groq carregada com sucesso.");

const groq = new OpenAI({
  apiKey: apiKey,
  baseURL: 'https://api.groq.com/openai/v1', 
});

app.use(cors());
app.use(express.json());

app.post('/api/generate', async (req, res) => {
  console.log("Recebida requisição em /api/generate...");
  try {
    const { productName, productDesc } = req.body;

    const systemPrompt = `
      Você é um assistente de marketing especialista em copywriting chamado CopyGenius.
      Sua tarefa é gerar textos criativos para marketing.
      O usuário fornecerá um nome de produto e uma descrição.
      Formate a resposta EXATAMENTE assim, sem texto extra antes ou depois:

      [INSTAGRAM]
      (Texto para o post do Instagram aqui)
      
      [TWITTER]
      (Texto para o Tweet aqui, máximo 280 caracteres)
      
      [EMAIL]
      (Texto para um breve e-mail marketing aqui)
    `;

    const userPrompt = `Produto: "${productName}"\nDescrição: "${productDesc}"`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { "role": "system", "content": systemPrompt },
        { "role": "user", "content": userPrompt }
      ],
    });

    const text = completion.choices[0].message.content;

    console.log("Conteúdo gerado pela Groq com sucesso.");
    res.json({ content: text });

  } catch (error) {
    console.error("Erro na API da Groq:", error.message);
    res.status(500).json({ error: 'Erro ao gerar conteúdo.' });
  }
});

app.listen(port, () => {
  console.log(`🚀 Servidor backend rodando em http://localhost:${port}`);
});