import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const result = login(email, password);

        if (result.success) {
            navigate('/home');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="relative w-full h-screen bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center bg-no-repeat">
            <div className="bg-black/60 w-full h-full">
                <nav className="px-4 py-6 md:px-8">
                    <Link to="/" className="text-netflix-red text-4xl font-bold cursor-pointer">
                        NETFLIX
                    </Link>
                </nav>

                <div className="flex justify-center items-center h-[80vh]">
                    <div className="bg-black/75 p-16 rounded w-full max-w-[450px]">
                        <h1 className="text-white text-3xl font-bold mb-8">Sign In</h1>

                        {error && <p className="p-3 bg-orange-500 text-white text-sm rounded mb-4">{error}</p>}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <input
                                type="email"
                                placeholder="Email"
                                className="p-3 bg-[#333] rounded text-white focus:outline-none focus:bg-[#454545]"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                className="p-3 bg-[#333] rounded text-white focus:outline-none focus:bg-[#454545]"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button className="bg-netflix-red py-3 rounded font-bold text-white mt-4 hover:bg-red-700 transition-colors">
                                Sign In
                            </button>
                        </form>

                        <div className="mt-8 text-gray-400 text-sm">
                            <p>
                                New to Netflix?{' '}
                                <Link to="/signup" className="text-white hover:underline cursor-pointer">
                                    Sign Up
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
