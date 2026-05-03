import { useState, useEffect } from "react";
import { generateContent, getStudyHistory, deleteStudyHistoryItem } from "../api/ai";
import StreakCard from "../components/StreakCard";
import ReactMarkdown from "react-markdown";
import { History, BookOpen, Clock, Trash2, Zap, Sparkles, BarChart3, Brain } from "lucide-react";
import { toast } from "react-hot-toast";

const Dashboard = () => {
    const [topic, setTopic] = useState("");
    const [type, setType] = useState("summary");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await getStudyHistory();
            setHistory(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleGenerate = async () => {
        if (!topic) return toast.error("Enter a topic");
        setLoading(true);
        try {
            const data = await generateContent(topic, type);
            setResult(data.data.content);
            setHistory([data.data, ...history]);
            toast.success("Generated 🚀");
        } catch (err) {
            toast.error("Error generating");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        await deleteStudyHistoryItem(id);
        setHistory(history.filter(item => item._id !== id));
    };

    // AI Insight Logic (NEW)
    const getInsight = () => {
        if (history.length === 0) return "Start learning to unlock insights 🚀";

        const summaryCount = history.filter(h => h.type === "summary").length;
        const quizCount = history.filter(h => h.type === "quiz").length;

        if (summaryCount > quizCount) {
            return "You focus more on summaries. Try quizzes to test retention 🧠";
        } else {
            return "Good balance! Keep practicing consistently 🔥";
        }
    };

    return (
        <div className="space-y-8">

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard title="Total Topics" value={history.length} />
                <StatCard title="Summaries" value={history.filter(h => h.type === "summary").length} />
                <StatCard title="Quizzes" value={history.filter(h => h.type === "quiz").length} />
                <StatCard title="Roadmaps" value={history.filter(h => h.type === "roadmap").length} />
            </div>

            {/* HEADER */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">AI Study Dashboard</h1>
                <StreakCard />
            </div>

            {/* INPUT */}
            <div className="flex gap-4 flex-col md:flex-row">
                <input
                    className="flex-1 bg-slate-800 p-3 rounded-xl"
                    placeholder="Enter topic..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                />

                <select value={type} onChange={(e) => setType(e.target.value)} className="bg-slate-800 p-3 rounded-xl">
                    <option value="summary">Summary</option>
                    <option value="quiz">Quiz</option>
                    <option value="roadmap">Roadmap</option>
                </select>

                <button
                    onClick={handleGenerate}
                    className="bg-indigo-600 px-6 py-3 rounded-xl flex items-center gap-2"
                >
                    <Sparkles size={18} /> Generate
                </button>
            </div>
            <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-xl flex items-center gap-3">
                <Brain className="text-indigo-400" />
                <p>{getInsight()}</p>
            </div>

            {/* MAIN GRID */}
            <div className="grid lg:grid-cols-3 gap-6">

                {/* RESULT */}
                <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl min-h-[300px]">
                    {result ? (
                        <ReactMarkdown>{result}</ReactMarkdown>
                    ) : (
                        <div className="text-center text-slate-400 mt-20">
                            <BookOpen size={40} className="mx-auto mb-2" />
                            Generate something to see results
                        </div>
                    )}
                </div>

                {/* HISTORY */}
                <div className="bg-slate-800 p-4 rounded-xl max-h-[500px] overflow-y-auto">
                    <div className="flex items-center gap-2 mb-4">
                        <History size={18} /> History
                    </div>

                    {history.map(item => (
                        <div key={item._id} className="p-3 border-b border-slate-700 flex justify-between">
                            <span className="truncate">{item.topic}</span>
                            <Trash2 size={14} onClick={(e) => handleDelete(e, item._id)} />
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

const StatCard = ({ title, value }) => (
    <div className="bg-slate-800 p-4 rounded-xl flex flex-col items-center">
        <BarChart3 className="mb-2 text-indigo-400" />
        <p className="text-lg font-bold">{value}</p>
        <p className="text-xs text-slate-400">{title}</p>
    </div>
);

export default Dashboard;