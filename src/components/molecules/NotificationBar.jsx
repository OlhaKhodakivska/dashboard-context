import { useApp } from '../../context/AppContext';
import { Button } from '../atoms/Button';
import styles from './NotificationBar.module.css';

export function NotificationBar() {
  const { notifications, resetNotifications } = useApp();

  return (
    <div className={styles.bar}>
      <span>🔔 Unread notifications: <strong>{notifications}</strong></span>
      {notifications > 0 && (
        <Button onClick={resetNotifications}>Clear</Button>
      )}
    </div>
  );
}
