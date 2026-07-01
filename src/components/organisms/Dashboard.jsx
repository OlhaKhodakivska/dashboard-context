import { SettingsPanel } from './SettingsPanel';
import { NotificationBar } from '../molecules/NotificationBar';
import styles from './Dashboard.module.css';

export function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <NotificationBar />
      <SettingsPanel />

      {/* "Why Global?" section (Task 5) */}
      <div className={styles.whyGlobal}>
        <h4>Why Global?</h4>
        <p>
          The user name, theme, and notifications are <strong>global</strong> because they are used in both Header and SettingsPanel.
          The settings input text stays <strong>local</strong> because it is only needed while typing and is not used by other components.
        </p>
      </div>
    </div>
  );
}
