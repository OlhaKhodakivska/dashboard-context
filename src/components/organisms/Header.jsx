import { useApp } from '../../context/AppContext';
import styles from './Header.module.css';

export function Header() {
  const { user, theme } = useApp();

  return (
    <header className={styles.header}>
      <h2>Dashboard App</h2>
      <div>
        <span>User: <strong>{user}</strong></span> |
        <span> Theme: <strong>{theme}</strong></span>
      </div>
    </header>
  );
}
