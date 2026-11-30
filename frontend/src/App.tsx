import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/MainLayout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { AnalyzePage } from './pages/AnalyzePage';
import { HistoryPage } from './pages/HistoryPage';
import { initialComments } from './data/mockComments';
import type { CommentRecord } from './types/comment';

export const App: React.FC = () => {
  const [user, setUser] = useState<string | null>(() => localStorage.getItem('demo_user'));
  const [records, setRecords] = useState<CommentRecord[]>(initialComments);

  const handleLogin = (username: string) => {
    localStorage.setItem('demo_user', username);
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('demo_user');
    setUser(null);
  };

  const handleAddRecord = (record: CommentRecord) => {
    setRecords((prev) => [record, ...prev]);
  };

  const handleDeleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />}
        />

        <Route
          path="/"
          element={
            user ? (
              <MainLayout username={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route index element={<DashboardPage records={records} />} />
          <Route path="analyze" element={<AnalyzePage onAddRecord={handleAddRecord} />} />
          <Route
            path="history"
            element={<HistoryPage records={records} onDeleteRecord={handleDeleteRecord} />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;