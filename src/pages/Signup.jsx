import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const result = signup(name, email, password);

        if (result.success) {
            navigate('/login');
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
                        <h1 className="text-white text-3xl font-bold mb-8">Sign Up</h1>

                        {error && <p className="p-3 bg-orange-500 text-white text-sm rounded mb-4">{error}</p>}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Name"
                                className="p-3 bg-[#333] rounded text-white focus:outline-none focus:bg-[#454545]"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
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
                                Sign Up
                            </button>
                        </form>

                        <div className="mt-8 text-gray-400 text-sm">
                            <p>
                                Already subscribed to Netflix?{' '}
                                <Link to="/login" className="text-white hover:underline cursor-pointer">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
