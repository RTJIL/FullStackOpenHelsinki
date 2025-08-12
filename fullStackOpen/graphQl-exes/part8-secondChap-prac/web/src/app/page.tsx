import styles from './page.module.css'
import App, { updateCache } from './components/App'

export default function Home() {  
  return (
    <div className={styles.container}>
      <App />
    </div>
  )
}
