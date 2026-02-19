import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Player = () => {
    const { title } = useParams();
    const navigate = useNavigate();

    // Map keywords to verified YouTube Video IDs to avoid "Video Unavailable"
    const getTrailerId = (query) => {
        const lowerQuery = query.toLowerCase();

        // 1. Specific Matches (Expanded)
        const trailerMap = {
            'avengers': 'TcMBFSGVi1c', // Endgame
            'batman': 'mqqft2x_Aa4',   // The Batman
            'spider': 'JfVOs4VSpmA',   // No Way Home
            'iron man': '8ugaeA-nMTc',
            'captain america': 'JerVrbLldXw',
            'thor': 'Go8nTmfrQd8',
            'hulk': 'xbqNb2PFKKA',
            'doctor strange': 'Rt_UqUm38BI',
            'black widow': 'ybji16u608U',
            'deadpool': 'ONHBaC-pfsk',
            'joker': 'zAGVQLHvwOY',
            'superman': 'T6DJcgm3wNY', // Man of Steel
            'wonder woman': '1Q8fG0TtVAY',
            'justice league': '3cxixDgHUYw',
            'aquaman': 'WDkg3h8PCVU',
            'flash': 'hebWYacbdvc',
            'venom': 'u9Mv98Gr5pY',
            'rrr': 'NgBoMJy386M',
            'kgf': 'JKa05nyUmuQ',
            'pushpa': 'Q1NKMPhP8PY',
            'baahubali': 'sOEg_YZQsTI',
            'kantara': '8CnD9c6bS7k',
            'salaar': '4GPvYMKtrtI',
            'jawan': 'COv52Qyctws',
            'pathaan': 'vqu4z34wENw',
            'leo': 'Po3jStA673E',
            'jailer': 'XqcFRjW7h_8',
            'vikram': 'OKBMCL-frPU'
        };

        for (const [key, id] of Object.entries(trailerMap)) {
            if (lowerQuery.includes(key)) return id;
        }

        // 2. Generic Trailer Pool (High quality, mixed genres, no cartoons)
        const trailerPool = [
            'T6OJnOJnKvo', // Red Notice (Action/Comedy)
            'L6P3nI6VnlY', // Extraction (Action)
            'YQduxQZuxg4', // 6 Underground (Action)
            '5YEVQDr2f3Q', // Murder Mystery (Comedy/Mystery)
            'IE8HIsIrq4o', // The Adam Project (Sci-Fi/Adventure)
            '2QKg5SZ_35I', // Jumanji: Welcome to the Jungle (Adventure)
            'X2m-08cOAbc', // Free Guy (Action/Comedy)
            'f_HvoipFkxc', // Jungle Cruise (Adventure)
            'eHp3MbsCbMg', // Uncharted (Action/Adventure)
            'BmllggGO4pM', // The Gray Man (Action)
            'bgf6_0mIPwo', // Spenser Confidential (Action/Comedy)
            'Fo3yRLLrXQA', // Triple Frontier (Action)
            'xw1vDnva_1g', // Project Power (Sci-Fi/Action)
            'DXuOb_29eQo'  // The Man from Toronto (Action/Comedy)
        ];

        // 3. Deterministic Hashing based on Title
        let hash = 0;
        for (let i = 0; i < query.length; i++) {
            hash = query.charCodeAt(i) + ((hash << 5) - hash);
        }

        // Ensure positive index within pool bounds
        const index = Math.abs(hash) % trailerPool.length;

        return trailerPool[index];
    };

    const videoId = getTrailerId(title);

    // Debugging
    console.log("Playing video:", videoId, "for query:", title);

    return (
        <div className="w-full h-screen bg-black flex flex-col">
            <div className="absolute top-0 left-0 p-4 z-10 w-full flex items-center bg-gradient-to-b from-black/80 to-transparent">
                <button
                    onClick={() => navigate(-1)}
                    className="text-white hover:text-netflix-red transition-colors flex items-center gap-2"
                >
                    <ArrowLeft className="w-6 h-6" /> <span className="text-xl font-bold">Back</span>
                </button>
            </div>

            <div className="flex-1 w-full h-full relative">
                <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    );
};

export default Player;
