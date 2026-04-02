import { useState } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import './styles/App.scss';

export default function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  return (
    <div className="app">
      <header className="app-header">
        <h1>User <span>Manager</span></h1>
        <p>Create, search, and manage your team directory</p>
      </header>

      <main className="app-layout">
        <UserForm onUserCreated={() => setRefreshTrigger(t => t + 1)} />
        <UserList refreshTrigger={refreshTrigger} />
      </main>
    </div>
  );
}