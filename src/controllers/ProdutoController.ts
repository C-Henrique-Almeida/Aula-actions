import { Request, Response } from "express";

import { cache } from "../config/cache";

export class ProdutoController {

  async listar(req: Request, res: Response) {

    const chave = "lista_produtos";

    const dadosCache = cache.get(chave);

    if (dadosCache) {

      return res.json({
        origem: "cache",
        dados: dadosCache
      });

    }

    // Simulando consulta ao banco
    const produtos = [
      { id: 1, nome: "Notebook" },
      { id: 2, nome: "Mouse" },
      { id: 3, nome: "Teclado" }
    ];

    cache.set(chave, produtos);

    return res.json({
      origem: "banco de dados",
      dados: produtos
    });

  }

}