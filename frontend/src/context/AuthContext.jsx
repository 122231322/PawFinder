
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

const AuthContext = createContext(null);

const API_BASE = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'
    }/api/auth`;

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('pawfinder-user')) || null;
        } catch {
            return null;
        }
    });

    const [token, setToken] = useState(
        () => localStorage.getItem('pawfinder-token')
    );

    const [isAuthLoading, setIsAuthLoading] = useState(true);

    // Verify the saved token when the application starts
    useEffect(() => {
        async function verifyToken() {
            if (!token) {
                setIsAuthLoading(false);
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/me`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Session expired.');
                }

                const data = await response.json();

                setUser(data.user);
                localStorage.setItem(
                    'pawfinder-user',
                    JSON.stringify(data.user)
                );
            } catch (error) {
                localStorage.removeItem('pawfinder-user');
                localStorage.removeItem('pawfinder-token');

                setUser(null);
                setToken(null);
            } finally {
                setIsAuthLoading(false);
            }
        }

        verifyToken();
    }, [token]);

    function login(userData, authToken) {
        localStorage.setItem('pawfinder-user', JSON.stringify(userData));
        localStorage.setItem('pawfinder-token', authToken);

        setUser(userData);
        setToken(authToken);
    }

    function logout() {
        localStorage.removeItem('pawfinder-user');
        localStorage.removeItem('pawfinder-token');

        setUser(null);
        setToken(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isLoggedIn: Boolean(token && user),
                isAuthLoading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
