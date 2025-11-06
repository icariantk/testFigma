import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoggedOut from './components/LoggedOut';
import { Register } from './components/Register';
import { Discover } from './components/Discover';
import { Chats } from './components/Chats';
import { IndividualChat } from './components/IndividualChat';
import * as api from './services/api';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="w-[375px] h-[812px] mx-auto flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  const { user, login, register: registerUser } = useAuth();

  return (
    <div className="w-[375px] h-[812px] mx-auto bg-gray-100">
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Navigate to="/discover" replace />
            ) : (
              <LoggedOut onLogin={login} />
            )
          }
        />
        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/discover" replace />
            ) : (
              <Register onRegister={registerUser} />
            )
          }
        />
        <Route
          path="/discover"
          element={
            <ProtectedRoute>
              <Discover fetchPhotos={api.getPhotos} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chats"
          element={
            <ProtectedRoute>
              <Chats fetchChats={api.getChats} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chats/:chatId"
          element={
            <ProtectedRoute>
              <IndividualChat
                fetchMessages={api.getChatMessages}
                sendMessage={api.sendChatMessage}
                currentUserId={user?.id || ''}
              />
            </ProtectedRoute>
          }
        />
        <Route path="/search" element={<ProtectedRoute><div className="w-full h-full flex items-center justify-center">Search (Coming Soon)</div></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><div className="w-full h-full flex items-center justify-center">Profile (Coming Soon)</div></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App
