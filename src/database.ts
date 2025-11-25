export interface Book {
  id?: number;
  nome?: string;
  ano?: number;
}

export const DATABASE_BOOKS: Book[] = [
  { id: 1, nome: "Hábitos Atomicos", ano: 2024 },
  { id: 2, nome: "Game of Thrones", ano: 2020 },
  { id: 3, nome: "Senhor dos anéis", ano: 1980 },
  { id: 4, nome: "Neuromancer", ano: 1980 },
];