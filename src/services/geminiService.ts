import axios from "axios";
import fs from "fs";
import path from "path";
import "dotenv/config";
import type { CriterioDTO } from "../dtos/criterioDTO.js";

const sTemplate = fs.readFileSync(
  path.resolve(process.cwd(), "src", "docs", "criterio.md"),
  "utf-8"
);

const erroTemporario = (erro: unknown) => {
  if (!axios.isAxiosError(erro)) return false;

  const status = erro.response?.status;
  return status === 429 || (status !== undefined && status >= 500);
};

export const gerarResposta = async (dados: CriterioDTO) => {
  const prefixoPorTipo = {
    bug: "cha",
    sugestao: "sug",
    migracao: "mig",
  } as const;

  const sPrompt = `
${sTemplate}

Dados:
CHA: ${dados.cha}
Descrição: ${dados.descricao}
Tipo: ${dados.tipo}
Prefixo do chamado: ${prefixoPorTipo[dados.tipo]}
${dados.ambiente ? `Ambiente: ${dados.ambiente}` : ""}
Atualizações: ${dados.atualizacoes}
Link: ${dados.link}
Pasta: ${dados.pasta}
Solução: ${dados.solucao}
Testes: ${Array.isArray(dados.testes) ? dados.testes.join("\n") : dados.testes}

⚠️ IMPORTANTE:
Retorne SOMENTE o critério de aceite final.
Não escreva nenhuma frase como "Template para o criterio de aceite" antes ou depois"
`;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY não configurada no arquivo .env");
  }

  const gerarComGemini = async (model: string) => {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        system_instruction: {
          parts: [{ text: "Você é especialista em critérios de aceite." }],
        },
        contents: [{ role: "user", parts: [{ text: sPrompt }] }],
        generationConfig: { temperature: 0.2 },
      },
      { headers: { "Content-Type": "application/json" } }
    );

    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error(`Nenhuma resposta gerada pelo Gemini (${model}).`);
    return text;
  };

  const gerarComOpenRouter = async () => {
    const apiKeyOpenRouter = process.env.OPENROUTER_API_KEY;
    if (!apiKeyOpenRouter) {
      throw new Error("OPENROUTER_API_KEY não configurada no arquivo .env");
    }

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: process.env.OPENROUTER_MODEL || "openrouter/free",
        messages: [
          { role: "system", content: "Você é especialista em critérios de aceite." },
          { role: "user", content: sPrompt },
        ],
        temperature: 0.2,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKeyOpenRouter}`,
          "Content-Type": "application/json",
        },
      }
    );

    const text = response.data?.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) {
      throw new Error("Nenhuma resposta gerada pelo OpenRouter.");
    }
    return text;
  };

  const modelosGemini = [...new Set([
    process.env.GEMINI_MODEL || "gemini-3.8-flash",
    process.env.GEMINI_FALLBACK_MODEL || "gemini-3.7-flash",
  ])];

  for (const model of modelosGemini) {
    try {
      return await gerarComGemini(model);
    } catch (erro) {
      if (!erroTemporario(erro)) throw erro;
      console.warn(`Gemini indisponível (${model}); tentando o próximo provedor.`);
    }
  }

  try {
    return await gerarComOpenRouter();
  } catch (erro) {
    if (erroTemporario(erro)) {
      console.error("OpenRouter também está temporariamente indisponível.");
    }
    throw erro;
  }
};
