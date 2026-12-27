import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { LanguageProvider } from './context/LanguageContext';
import {
  applyCustomCursor,
  getCustomCursorEnabled,
} from './utils/cursorPreference';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AiChatBubble from './components/AiChatBubble';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import FindPet from './pages/FindPet';
import QuickMatch from './pages/QuickMatch';
import PetProfile from './pages/PetProfile';
import LostFound from './pages/LostFound';
import ReportLostPet from './pages/ReportLostPet';
import ReportFoundPet from './pages/ReportFoundPet';
import EditReport from './pages/EditReport';
import Chats from './pages/Chats';
import Favorites from './pages/Favorites';
import Login from './pages/Login';
import Register from './pages/Register';
import Settings from './pages/Settings';

function App() {
  useEffect(() => {
    applyCustomCursor(getCustomCursorEnabled());
  }, []);

  return (
    <LanguageProvider>
      <AuthProvider>
        <FavoritesProvider>
          <BrowserRouter>
        <div className="app-layout">
          <Navbar />
          <main className="app-main paw-print-bg">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pets" element={<FindPet />} />
              <Route path="/quick-match" element={<QuickMatch />} />
              <Route path="/pets/:id" element={<PetProfile />} />
              <Route path="/lost-found" element={<LostFound />} />
              <Route path="/lost-found/lost" element={<ReportLostPet />} />
              <Route path="/lost-found/found" element={<ReportFoundPet />} />
              <Route path="/lost-found/edit/:id" element={<EditReport />} />

              <Route path="/favorites" element={<Favorites />} />

              <Route
                path="/chats"
                element={
                  <ProtectedRoute>
                    <Chats />
                  </ProtectedRoute>
                }
              />

              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <AiChatBubble />
        </BrowserRouter>
        </FavoritesProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;