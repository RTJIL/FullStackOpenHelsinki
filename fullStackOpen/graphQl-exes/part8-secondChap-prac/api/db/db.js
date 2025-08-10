// db/db.js

import { v4 as uuidv4 } from 'uuid'

export const authors = [
  {
    name: 'Prime',
    id: uuidv4(),
    born: 1992,
  },

  {
    name: 'Pol',
    id: uuidv4(),
    born: 2002,
  },

  {
    name: 'Sloth',
    id: uuidv4(),
    born: 2020,
  },

  {
    name: 'Artem',
    id: uuidv4(),
    born: 1939,
  },
]

export const books = [
  {
    name: 'Atomic Habits',
    rating: Math.ceil(Math.random() * 10),
    sales: Math.floor(Math.random() * 10000000),
    id: uuidv4(),
    author: authors[Math.floor(Math.random() * authors.length)],
    genres: ['Horror'],
  },
  {
    name: 'Grind or Die',
    rating: Math.ceil(Math.random() * 10),
    sales: Math.floor(Math.random() * 10000000),
    id: uuidv4(),
    author: authors[Math.floor(Math.random() * authors.length)],
    genres: ['Philosophy', 'Psych'],
  },
  {
    name: 'Energy like from god',
    rating: Math.ceil(Math.random() * 10),
    sales: Math.floor(Math.random() * 10000000),
    id: uuidv4(),
    author: authors[Math.floor(Math.random() * authors.length)],
    genres: ['Action'],
  },
  {
    name: 'How to give a fuck',
    rating: Math.ceil(Math.random() * 10),
    sales: Math.floor(Math.random() * 10000000),
    id: uuidv4(),
    author: authors[Math.floor(Math.random() * authors.length)],
    genres: ['Drama'],
  },
  {
    name: 'How to get rich',
    rating: Math.ceil(Math.random() * 10),
    sales: Math.floor(Math.random() * 10000000),
    id: uuidv4(),
    author: authors[Math.floor(Math.random() * authors.length)],
    genres: ['Thriller'],
  },
  {
    name: 'Emotions?',
    rating: Math.ceil(Math.random() * 10),
    sales: Math.floor(Math.random() * 10000000),
    id: uuidv4(),
    author: authors[Math.floor(Math.random() * authors.length)],
    genres: ['Commedy'],
  },
]
