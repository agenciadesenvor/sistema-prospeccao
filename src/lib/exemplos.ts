/**
 * Negócio fictício que preenche cada modelo na tela "Ver modelo".
 * Cada modelo mostra um exemplo do próprio nicho; modelo sem entrada usa o PADRAO.
 * Para um modelo novo, acrescente uma linha com o slug dele.
 */
type Exemplo = { nome: string; categoria: string; cidade: string; endereco: string };

const PADRAO: Exemplo = { nome: "Casa Aurora", categoria: "Comércio local", cidade: "Campinas", endereco: "Rua das Palmeiras, 120 - Centro" };

const POR_SLUG: Record<string, Exemplo> = {
  "bio-noir": { nome: "Estúdio Grafite Tattoo", categoria: "Estúdio de tatuagem", cidade: "Curitiba", endereco: "Rua XV de Novembro, 840 - Centro" },
  "bio-premium": { nome: "Clínica Âmbar", categoria: "Clínica de estética", cidade: "Belo Horizonte", endereco: "Rua Pernambuco, 415 - Savassi" },
  "bio-revista": { nome: "Salão Maré Alta", categoria: "Salão de beleza", cidade: "Florianópolis", endereco: "Rua Bocaiúva, 210 - Centro" },
  "bio-rota": { nome: "Cantina Dona Lia", categoria: "Restaurante", cidade: "Porto Alegre", endereco: "Rua Fernandes Vieira, 55 - Bom Fim" },
  "bio-vitrine": { nome: "Sorriso Claro Odontologia", categoria: "Clínica odontológica", cidade: "Recife", endereco: "Av. Conselheiro Aguiar, 1200 - Boa Viagem" },
  "bio-dossie": { nome: "Andrade & Lima Advogados", categoria: "Escritório de advocacia", cidade: "Brasília", endereco: "SCS Quadra 2, Bloco C - Asa Sul" },
  "bio-portaria": { nome: "Moraes Advocacia", categoria: "Advocacia empresarial", cidade: "São Paulo", endereco: "Rua Haddock Lobo, 585 - Cerqueira César" },
  "bio-letreiro": { nome: "Pizzaria Forno Velho", categoria: "Pizzaria", cidade: "Santos", endereco: "Av. Ana Costa, 310 - Gonzaga" },
  "bio-carimbo": { nome: "Barbearia Navalha de Ouro", categoria: "Barbearia", cidade: "Goiânia", endereco: "Rua 9, 450 - Setor Oeste" },
  "bio-brinquedo": { nome: "Patas & Petiscos", categoria: "Pet shop", cidade: "Ribeirão Preto", endereco: "Rua São Sebastião, 980 - Centro" },
  "bio-placar": { nome: "Ringue Norte Boxe", categoria: "Academia de boxe", cidade: "Fortaleza", endereco: "Av. Santos Dumont, 2300 - Aldeota" },
  "bio-adesivo": { nome: "Doce Cantinho", categoria: "Doceria", cidade: "Salvador", endereco: "Rua da Paciência, 120 - Rio Vermelho" },
  "bio-embrulho": { nome: "Flor de Lis Floricultura", categoria: "Floricultura", cidade: "Niterói", endereco: "Rua Gavião Peixoto, 88 - Icaraí" },
  "bio-estrela": { nome: "Esmalte & Brilho", categoria: "Manicure", cidade: "Natal", endereco: "Av. Prudente de Morais, 640 - Tirol" },
  "bio-foco": { nome: "Ótica Lumière", categoria: "Ótica", cidade: "Vitória", endereco: "Av. Jerônimo Monteiro, 330 - Centro" },
  "bio-lona": { nome: "Oficina Rota 7", categoria: "Oficina mecânica", cidade: "Uberlândia", endereco: "Av. João Naves de Ávila, 1500 - Santa Mônica" },
  "bio-estetica": { nome: "Clínica Pele Leve", categoria: "Clínica de estética", cidade: "Maceió", endereco: "Av. Dr. Antônio Gouveia, 700 - Pajuçara" },
  "bio-retrato-preto": { nome: "Helena Duarte", categoria: "Estética facial", cidade: "Campinas", endereco: "Rua Coronel Quirino, 1100 - Cambuí" },
  "bio-retrato-nude": { nome: "Bianca Moretti", categoria: "Harmonização facial", cidade: "Londrina", endereco: "Av. Higienópolis, 1400 - Centro" },
  "bio-editorial-dourado": { nome: "Marina Albuquerque", categoria: "Design de sobrancelhas", cidade: "Recife", endereco: "Rua da Hora, 520 - Espinheiro" },
  "bio-verde-dourado": { nome: "Renata Siqueira", categoria: "Clínica de estética", cidade: "Uberaba", endereco: "Av. Leopoldino de Oliveira, 2100 - Centro" },
  "bio-lotus": { nome: "Lívia Monteiro", categoria: "Nutrição e bem-estar", cidade: "Aracaju", endereco: "Av. Jorge Amado, 900 - Jardins" },
  "bio-glow-dourado": { nome: "Isabela Fontana", categoria: "Lash designer", cidade: "Cascavel", endereco: "Rua Paraná, 2450 - Centro" },
  "bio-noir-dourado": { nome: "Camila Rocha", categoria: "Maquiadora profissional", cidade: "Belém", endereco: "Av. Nazaré, 1100 - Nazaré" },
  "bio-mostruario": { nome: "Júlia Navarro", categoria: "Consultora de imagem", cidade: "Ribeirão Preto", endereco: "Av. Presidente Vargas, 2001 - Jardim América" },
  "bio-retrato-marinho": { nome: "Laura Valente", categoria: "Nutricionista", cidade: "Joinville", endereco: "Rua Visconde de Taunay, 380 - Atiradores" },
  "bio-stories": { nome: "Corvo Negro Tattoo", categoria: "Estúdio de tatuagem", cidade: "Belém", endereco: "Tv. Rui Barbosa, 610 - Reduto" },
  "bio-retalho": { nome: "Doces da Vó Zita", categoria: "Doceria", cidade: "Juiz de Fora", endereco: "Rua Halfeld, 390 - Centro" },
  "bio-faixas": { nome: "Camila Prado", categoria: "Psicóloga", cidade: "Teresina", endereco: "Av. Dom Severino, 1200 - Fátima" },
  "bio-fotograma": { nome: "Rafael Brandão Fotografia", categoria: "Fotógrafo", cidade: "Campo Grande", endereco: "Rua 14 de Julho, 2250 - Centro" },
  "bio-balcao": { nome: "Chapa Quente Burger", categoria: "Hamburgueria", cidade: "Cuiabá", endereco: "Av. Getúlio Vargas, 880 - Centro Sul" },
  "bio-vidro": { nome: "Alicerce Imóveis", categoria: "Imobiliária", cidade: "João Pessoa", endereco: "Av. Epitácio Pessoa, 3100 - Tambaú" },
  "bio-picote": { nome: "Studio Lume Cabelos", categoria: "Salão de beleza", cidade: "Sorocaba", endereco: "Rua Barão de Tatuí, 520 - Vila Jardini" },
  "bio-baralho": { nome: "Clave Viva Escola de Música", categoria: "Escola de música", cidade: "Maringá", endereco: "Av. Brasil, 4200 - Zona 1" },
  "bio-ficha": { nome: "Ribeiro Contabilidade", categoria: "Escritório de contabilidade", cidade: "Caxias do Sul", endereco: "Rua Sinimbu, 1650 - Centro" },
  "bio-cartaz": { nome: "Bicho Feliz Veterinária", categoria: "Clínica veterinária", cidade: "Petrolina", endereco: "Av. Souza Filho, 700 - Centro" },
  "bio-travessao": { nome: "Corte Seco Barbearia", categoria: "Barbearia", cidade: "Juiz de Fora", endereco: "Rua Halfeld, 740 - Centro" },
  "bio-mural": { nome: "Pulso Treino Funcional", categoria: "Academia", cidade: "Blumenau", endereco: "Rua Sete de Setembro, 1180 - Centro" },
  "bio-glace": { nome: "Padaria Pão de Fogo", categoria: "Padaria", cidade: "Pelotas", endereco: "Rua General Osório, 760 - Centro" },
};

const semAcento = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Valores fictícios do nicho do modelo (nome, categoria, cidade, endereço, Instagram e iniciais). */
export function exemploDoModelo(slug: string): Record<string, string> {
  const e = POR_SLUG[slug] ?? PADRAO;
  const palavras = e.nome.split(/\s+/).filter((p) => /^[A-Za-zÀ-ÿ]/.test(p) && !/^(de|da|do|das|dos|e)$/i.test(p));
  const iniciais = palavras.slice(0, 2).map((p) => semAcento(p[0]).toUpperCase()).join("");
  const instagram = "@" + semAcento(e.nome).toLowerCase().replace(/[^a-z0-9]/g, "");
  return { ...e, iniciais, instagram };
}
