// Cardápio informado pelo fornecedor em 28/12/2026.
// Sabor do bolo ainda a definir. Dados comerciais omitidos.
export type MenuCategory = { title: string; description?: string; items: string[] };
export const weddingMenu: MenuCategory[] = [
  {
    "title": "Canapés e tartaletes",
    "items": [
      "Canapés",
      "Tartaletes"
    ]
  },
  {
    "title": "Salgados assados",
    "items": [
      "Empada de frango",
      "Empada de frango e palmito",
      "Pastel de guaraná",
      "Bombom de bacon e goiabada",
      "Guavatinha de fios de ovos e bacon"
    ]
  },
  {
    "title": "Tábua de frios",
    "description": "Servida nas mesas dos convidados",
    "items": [
      "Queijo provolone",
      "Queijo muçarela",
      "Salame italiano",
      "Copa lombo",
      "Lombo canadense",
      "Blanquet de peru",
      "Azeitona",
      "Ovos de codorna",
      "Caponata de berinjela",
      "Pão sírio"
    ]
  },
  {
    "title": "Coquetel de salgados fritos",
    "items": [
      "Coxinha de frango com catupiry",
      "Quibe",
      "Rissole de milho e queijo",
      "Rissole de carne",
      "Rissole de pernil",
      "Croquete de abóbora com carne seca",
      "Bolinho de mandioca",
      "Bolinho de abóbora com calabresa e bacon",
      "Bolinha de queijo",
      "Croquete de costela bovina",
      "Iscas de tilápia",
      "Espetinho de frango"
    ]
  },
  {
    "title": "Jantar",
    "items": [
      "Arroz",
      "Tutu",
      "Salpicão",
      "Farofa",
      "Batata com ervas finas",
      "Salada verde e frutas",
      "Lombo"
    ]
  },
  {
    "title": "Sobremesas",
    "items": [
      "Bolo",
      "Doces tradicionais e finos"
    ]
  },
  {
    "title": "Bebidas",
    "items": [
      "Refrigerante",
      "Suco",
      "Água"
    ]
  }
];
