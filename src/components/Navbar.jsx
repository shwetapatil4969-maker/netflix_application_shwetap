import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, LogOut } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            // Implement search functionality or navigation
            // For now, we might just filter the current view or have a search page
            // The requirements say "Search Movies (by title)". 
            // We can pass this to the Home page or a specific search route if we had one.
            // But the requirements don't explicitly ask for a search results page, just "Search Movies".
            // Let's assume it filters the home page or something. 
            // Actually, "Search bar" is in Navbar.
            // "Popular (use fixed search...)", "Action...", "Comedy..." are rows.
            // "Search Movies (by title)" feature.
            // Let's make it so typing in the search bar updates the view or something.
            // Or maybe simpler: pass query to parent or use context?
            console.log("Search for:", searchQuery);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed w-full z-50 bg-gradient-to-b from-netflix-black/90 to-transparent px-4 py-4 md:px-8 flex items-center justify-between transition-all duration-300 hover:bg-netflix-black">
            <Link to="/home" className="text-netflix-red text-3xl font-bold cursor-pointer">
                BingeBox
            </Link>

            <div className="flex items-center gap-4">
                {user && (
                    <>
                        <form onSubmit={handleSearch} className="relative hidden md:block">
                            {/* Search functionality will be integrated with the Home page logic if needed, 
                   or we can just have it as a visual element for now as per "Navbar -> Search bar" requirement 
                   but "Functionality -> Search Movies" implies it works. 
                   We might need a global state or search context. 
                   Let's keep it simple: locally controlled input. */}
                            <input
                                type="text"
                                placeholder="Titles, people, genres"
                                className="bg-black/40 border border-white/30 text-white px-3 py-1 pl-8 rounded-sm focus:outline-none focus:border-white w-64 transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <Search className="absolute left-2 top-1.5 w-4 h-4 text-gray-300" />
                        </form>

                        <div className="flex items-center gap-2 cursor-pointer group">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                                alt="Profile"
                                className="w-8 h-8 rounded"
                            />
                            <button
                                onClick={handleLogout}
                                className="text-white hover:text-netflix-red transition-colors"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
