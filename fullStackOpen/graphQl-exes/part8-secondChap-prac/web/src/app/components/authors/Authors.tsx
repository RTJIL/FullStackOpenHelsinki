import styles from './authors.module.css'
import { Author } from '@home/app/lib/defs'

interface AuthorsProps {
  authors: Author[]
}

export default function Authors({ authors }: AuthorsProps) {
  return (
    <div className={styles.container}>
      <h2>authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {authors.map((a) => (
            <tr key={a.name}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
