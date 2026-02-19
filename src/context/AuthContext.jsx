import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for initial state
        const storedUser = localStorage.getItem('netflix_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signup = (name, email, password) => {
        // Basic validation
        if (!name || !email || !password) {
            return { success: false, message: "All fields are required" };
        }

        // Check if user already exists (mock check using another key or simplified logic)
        // For this simple app, we'll just store the user credentials in a database-like structure
        // But per requirements: "Store user data in localStorage as JSON"
        // We'll store a list of users or just the current one?
        // "Signup -> Validate inputs -> Store user data in localStorage as JSON -> Redirect to /login"
        // So we store the user CREDENTIALS effectively.

        // Let's store a map of users in 'netflix_users_db'
        const usersDb = JSON.parse(localStorage.getItem('netflix_users_db') || '{}');
        if (usersDb[email]) {
            return { success: false, message: "User already exists" };
        }

        const newUser = { name, email, password };
        usersDb[email] = newUser;
        localStorage.setItem('netflix_users_db', JSON.stringify(usersDb));

        return { success: true };
    };

    const login = (email, password) => {
        const usersDb = JSON.parse(localStorage.getItem('netflix_users_db') || '{}');
        const user = usersDb[email];

        if (user && user.password === password) {
            const sessionUser = { name: user.name, email: user.email };
            setUser(sessionUser);
            localStorage.setItem('netflix_user', JSON.stringify(sessionUser));
            return { success: true };
        } else {
            return { success: false, message: "Invalid email or password" };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('netflix_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
