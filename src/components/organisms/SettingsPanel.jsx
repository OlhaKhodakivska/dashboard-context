import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import styles from './SettingsPanel.module.css';

export function SettingsPanel() {
  const { setUser, theme, toggleTheme, addNotification } = useApp();

  // LOCAL STATE HERE (Task 2): the input text is only needed by this form.
  const [localInput, setLocalInput] = useState('');

  const handleSaveName = () => {
    if (localInput.trim()) {
      setUser(localInput);
      setLocalInput(''); // Clear the local state.
    }
  };

  return (
    <div className={styles.panel}>
      <h3>Settings</h3>

      <div className={styles.row}>
        <Input
          value={localInput}
          onChange={(e) => setLocalInput(e.target.value)}
          placeholder="New name..."
        />
        <Button onClick={handleSaveName}>Save name</Button>
      </div>

      <div className={styles.row}>
        <Button onClick={toggleTheme}>
          Change theme (Current: {theme})
        </Button>
        <Button onClick={addNotification}>
          +1 Notification
        </Button>
      </div>
    </div>
  );
}
