export type Author = {
  name: string
  id: string
  born: number
  bookCount: number
}

export type Book = {
  name: string
  rating: number
  sales: number
  id: string
  author: Author
  genres: [string]
}