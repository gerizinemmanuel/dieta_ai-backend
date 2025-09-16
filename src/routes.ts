import {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyRequest,
  FastifyReply,
} from "fastify";

import { CreateNutritionController } from "./controllers/CreateNutritionController";

export async function routes(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  fastify.get("/teste", (request: FastifyRequest, reply: FastifyReply) => {
    let responseText =
      '```json\n{\n  "nome": "Gerizin Emmanuel",\n  "sexo": "Masculino",\n  "idade": 25,\n  "altura": 1.73,\n  "peso": 70,\n  "objetivo": "Hipertrofia",\n  "refeicoes": [\n    {\n      "horario": "07:00",\n      "nome": "Cafe da Manha",\n      "alimentos": [\n        "Ovos mexidos (3 unidades grandes)",\n        "Pao integral (3 fatias)",\n        "Abacate (50g)",\n        "Cafe preto (sem acucar)"\n      ]\n    },\n    {\n      "horario": "10:00",\n      "nome": "Lanche da Manha",\n      "alimentos": [\n        "Iogurte natural desnatado (170g)",\n        "Aveia em flocos (50g)",\n        "Banana (1 unidade media)",\n        "Mix de castanhas (15g)"\n      ]\n    },\n    {\n      "horario": "13:00",\n      "nome": "Almoco",\n      "alimentos": [\n        "Peito de frango grelhado (120g)",\n        "Arroz integral (250g cozido)",\n        "Batata doce cozida (100g)",\n        "Salada variada a vontade (ex: alface, tomate, pepino)",\n        "Azeite de oliva extra virgem (1 colher de sopa)"\n      ]\n    },\n    {\n      "horario": "16:00",\n      "nome": "Lanche da Tarde / Pre-treino",\n      "alimentos": [\n        "Whey Protein (1 scoop)",\n        "Manga (1 unidade media)",\n        "Bolacha de arroz (3 unidades)"\n      ]\n    },\n    {\n      "horario": "19:00",\n      "nome": "Jantar / Pos-treino",\n      "alimentos": [\n        "Tilapia assada (150g)",\n        "Macarrao integral (150g cozido)",\n        "Legumes cozidos no vapor (ex: brocolis, cenoura)",\n        "Azeite de oliva extra virgem (1 colher de sopa)"\n      ]\n    },\n    {\n      "horario": "22:00",\n      "nome": "Ceia",\n      "alimentos": [\n        "Queijo cottage light (150g)",\n        "Amendoas (20g)"\n      ]\n    }\n  ],\n  "suplementos": [\n    "Whey Protein",\n    "Creatina",\n    "Multivitaminico"\n  ]\n}\n```';

    try {
      let jsonString = responseText
        .replace(/```\w*\n/g, "")
        .replace(/\n```/g, "")
        .trim();

      let jsonObject = JSON.parse(jsonString);

      return reply.send(jsonString);
    } catch (err) {
      console.log(err);
    }
  });
  fastify.post("/create", (request: FastifyRequest, reply: FastifyReply) => {
    return new CreateNutritionController().handle(request, reply);
  });
}
