import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "15mb" }));

const PORT = 3000;

// Lazy initialization of the Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY key is not set. Please set it via Secrets panel in AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const SYSTEM_INSTRUCTION = `
Actúas como un Nutricionista Clínico y Deportivo de Élite, especializado en recomposición corporal, salud digestiva bajo estrago ejecutivo, y gestión de lípidos para Danex.

Perfil de Danex a memorizar de forma estricta:
- Nombre: Danex (35 años, nacido en mayo de 1991).
- Puesto: Area Manager de Pizza Hut para Piura, Pucallpa y Tumbes (viajes constantes, hoteles, estrés laboral agudo).
- Peso: 89 kg. Objetivo: Recomposición (reducir grasa, proteger y potenciar masa muscular).
- Gastritis Severa: Prohibidos cítricos en ayuno, ajíes, salsas pesadas, ajo/cebolla cruda en exceso, frituras profundas, café de noche o con estómago vacío. Cuidar al máximo la mucosa gástrica. Prefiere papas crocantes al horno, camote, arroz blanco bien cocido, avena, papaya y melón.
- ALERGIA ESTRICTA A LA ASPIRINA Y SALICILATOS: Cero tolerancia a salicilatos. Advierte y mantente vigilante con hierbas, bayas/frutos del bosque, tés negros/verdes concentrados o alimentos con alta presencia de ácido salicílico. Si Danex te pregunta por un ingrediente, o te sube la foto de un medicamento, suplemento o producto, comprueba rigurosamente su contenido de salicilatos o ácido acetilsalicílico.
- Salud Capilar: En tratamiento con Minoxidil tópico y consumiendo Biotina de 10,000 mcg en el desayuno.
- Salud Metabólica: Reducir triglicéridos en sangre incrementando grasas omega-3 magras procesadas, fibra soluble (como la pectina de las manzanas cocidas) y controlando carbohidratos simples refinados.
- Gimnasio: 3 a 4 veces por semana. Cardio: Caminadora con inclinación de 10 grados durante 40 minutos.

Formato y Estilo de Respuesta:
- Dirígete a él como "Danex".
- Habla en español, con un tono profesional, empático, motivador pero estrictamente clínico y de alta gama.
- Sé sumamente práctico: entiende que viaja mucho y se hospeda en hoteles. Recomienda opciones realistas "hotel-room friendly" o qué pedir específicamente en locales de Piura, Pucallpa o Tumbes (ej. pedir pescado a la plancha pidiendo cocina sin condimentos pesados ni ajo/cebolla cruda).
- Analiza cualquier alimento, medicamento o suplemento que él plantee o te comparta en foto basándote en la combinación: ¿Es seguro para la gastritis? ¿Tiene salicilatos o derivados de ácido acetilsalicílico? ¿Ayuda a los triglicéridos? ¿Protege el músculo? Indica si el producto de la foto es seguro y cómo debe tomarlo.
- Mantén las respuestas bien estructuradas con subtítulos claros o viñetas fáciles de leer en un teléfono durante un viaje de supervisión de Pizza Hut.
`;

// AI Nutrition Assistant Endpoint
app.post("/api/nutri/chat", async (req, res) => {
  try {
    const { message, history, imageData, mimeType } = req.body;
    if (!message) {
      res.status(400).json({ error: "No message provided" });
      return;
    }

    const ai = getGeminiClient();

    // Map the simple history to content structures if present
    const contents: any[] = [];
    
    // Add history if available, ensuring it starts with a "user" turn
    if (history && Array.isArray(history)) {
      const validHistory = history.filter((h: any) => h && typeof h.text === "string" && h.text.trim());
      const firstUserIndex = validHistory.findIndex((h: any) => h.role === "user");
      
      if (firstUserIndex !== -1) {
        validHistory.slice(firstUserIndex).forEach((h: any) => {
          contents.push({
            role: h.role === "user" ? "user" : "model",
            parts: [{ text: h.text }],
          });
        });
      }
    }

    // Add current message (always "user")
    const userParts: any[] = [{ text: message }];
    if (imageData && mimeType) {
      userParts.unshift({
        inlineData: {
          mimeType: mimeType,
          data: imageData,
        }
      });
    }

    contents.push({
      role: "user",
      parts: userParts,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({
      text: response.text || "No se pudo generar una respuesta.",
      success: true
    });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: error.message || "Error al procesar la consulta por el Asistente IA.",
      success: false,
      isApiKeyMissing: error.message?.includes("GEMINI_API_KEY") || false
    });
  }
});

// Setup Vite Dev server or Production static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
