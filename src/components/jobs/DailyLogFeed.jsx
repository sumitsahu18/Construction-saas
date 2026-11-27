import React, { useState } from 'react';
import { 
    Clock, Plus, Camera, CheckCircle2, AlertTriangle, 
    Calendar, MapPin, Send, FileText, ChevronRight, X, Image as ImageIcon
} from 'lucide-react';
import toast from 'react-hot-toast';

const INITIAL_DAILY_LOGS = [
    {
        id: 1,
        time: '1:40 PM',
        description: 'Shampoo wall on hold pending architect review of 3" offset. Conflicted with 4" waste stack.',
        pinRef: 12,
        isBlocked: true,
        author: 'Raj (PM)',
        hasPhoto: false
    },
    {
        id: 2,
        time: '10:15 AM',
        description: 'Mirror backing installed in styling stations 1-6. 3/4" continuous plywood checked and secured.',
        pinRef: 8,
        isBlocked: false,
        author: 'Dev (Framer)',
        hasPhoto: true,
        photoLabel: 'Mirror_Backing_Stn1-6.jpg'
    },
    {
        id: 3,
        time: '8:30 AM',
        description: 'Morning safety briefing & toolbox talk. Fall protection and eye PPE checked. 4 crew on site.',
        pinRef: null,
        isBlocked: false,
        author: 'Aman (Drywall Lead)',
        hasPhoto: false
    },
    {
        id: 4,
        time: '7:02 AM',
        description: 'Site opened. Temporary power panel energized and work task zones prepped.',
        pinRef: null,
        isBlocked: false,
        author: 'Aman (Drywall Lead)',
        hasPhoto: false
    }
];

const DailyLogFeed = ({ 
    onSelectPin,
    onHighlightBlocked12 
}) => {
    const [logs, setLogs] = useState(INITIAL_DAILY_LOGS);
    const [logStatus, setLogStatus] = useState('Draft'); // 'Draft' | 'Submitted'
    const [showAddModal, setShowAddModal] = useState(false);
    const [newLogText, setNewLogText] = useState('');
    const [newLogPin, setNewLogPin] = useState('');
    const [newLogAuthor, setNewLogAuthor] = useState('Raj (PM)');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handlePinClick = (pinRef) => {
        if (pinRef === 12 && onHighlightBlocked12) {
            onHighlightBlocked12();
        } else if (onSelectPin) {
            onSelectPin(pinRef || 12);
        }
    };

    const handleAddEntry = (e) => {
        e?.preventDefault();
        if (!newLogText.trim()) return;

        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const newEntry = {
            id: Date.now(),
            time: timeStr,
            description: newLogText.trim(),
            pinRef: newLogPin ? parseInt(newLogPin, 10) : null,
            isBlocked: parseInt(newLogPin, 10) === 12,
            author: newLogAuthor,
            hasPhoto: false
        };

        setLogs([newEntry, ...logs]);
        setNewLogText('');
        setNewLogPin('');
        setShowAddModal(false);
        toast.success(`Daily log entry recorded at ${timeStr}!`);
    };

    const handleReviewAndSubmit = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            setLogStatus('Submitted');
            setIsSubmitting(false);
            toast.success('Daily Log successfully reviewed & submitted for today!');
        }, 400);
    };

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden flex flex-col h-full">
            {/* Header: Title, Draft status, Add Note & Review/Submit Actions */}
            <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="text-base font-black text-slate-900 tracking-tight">
                            Daily Log
                        </h2>
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider border ${
                            logStatus === 'Submitted'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}>
                            {logStatus}
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">
                        Today • Thursday, Oct 24, 2026
                    </p>
                </div>

                {/* Header Action Buttons */}
                <div className="flex items-center gap-2 flex-wrap">
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5 transition-all shadow-2xs"
                    >
                        <Plus size={13} />
                        <span>Add Note / Photo</span>
                    </button>

                    <button
                        onClick={handleReviewAndSubmit}
                        disabled={logStatus === 'Submitted' || isSubmitting}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-xs flex items-center gap-1.5 ${
                            logStatus === 'Submitted'
                                ? 'bg-emerald-800 text-white opacity-80 cursor-default'
                                : 'bg-[#064e3b] hover:bg-[#047857] text-white'
                        }`}
                    >
                        <CheckCircle2 size={13} />
                        <span>{logStatus === 'Submitted' ? 'Submitted' : 'Review & Submit'}</span>
                    </button>
                </div>
            </div>

            {/* Daily Log Feed Items */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50 max-h-[380px] md:max-h-[460px]">
                {logs.map((log) => {
                    const isPin12 = log.pinRef === 12;

                    return (
                        <div 
                            key={log.id} 
                            className={`p-3.5 rounded-xl border transition-all ${
                                isPin12 
                                    ? 'bg-orange-50/60 border-orange-200 shadow-2xs' 
                                    : 'bg-white border-slate-200/80 shadow-2xs'
                            }`}
                        >
                            {/* Top info: Time, Author, Pin reference badge */}
                            <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                                        {log.time}
                                    </span>
                                    <span className="text-[11px] font-bold text-slate-500">
                                        {log.author}
                                    </span>
                                </div>

                                {/* Clickable Pin Reference Badge */}
                                {log.pinRef && (
                                    <button
                                        onClick={() => handlePinClick(log.pinRef)}
                                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all shadow-2xs ${
                                            isPin12
                                                ? 'bg-orange-100 text-orange-800 hover:bg-orange-200 border border-orange-300 animate-pulse'
                                                : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                                        }`}
                                        title={`Click to jump to Pin #${log.pinRef} in drawing & discussion`}
                                    >
                                        <MapPin size={11} />
                                        <span>Pin {log.pinRef}</span>
                                    </button>
                                )}
                            </div>

                            {/* Description */}
                            <p className="text-xs text-slate-700 leading-relaxed font-medium">
                                {log.description}
                            </p>

                            {/* Photo Attachment if present */}
                            {log.hasPhoto && (
                                <div className="mt-2 flex items-center gap-2 p-1.5 bg-slate-100/80 rounded-lg text-slate-600 text-[11px] font-semibold border border-slate-200/60 w-fit">
                                    <Camera size={13} className="text-slate-500" />
                                    <span>{log.photoLabel || 'Attachment photo preview'}</span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Modal: Add Note or Photo */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
                        <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                            <h3 className="text-base font-black text-slate-900">Add Daily Log Entry</h3>
                            <button 
                                onClick={() => setShowAddModal(false)}
                                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleAddEntry} className="space-y-4">
                            <div>
                                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1">
                                    Activity Description
                                </label>
                                <textarea
                                    value={newLogText}
                                    onChange={(e) => setNewLogText(e.target.value)}
                                    placeholder="e.g. Mirror backing installed or shampoo wall status..."
                                    rows={3}
                                    required
                                    className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#064e3b] focus:bg-white resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1">
                                        Related Pin (Optional)
                                    </label>
                                    <input
                                        type="number"
                                        value={newLogPin}
                                        onChange={(e) => setNewLogPin(e.target.value)}
                                        placeholder="e.g. 12 or 8"
                                        className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#064e3b]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1">
                                        Author
                                    </label>
                                    <input
                                        type="text"
                                        value={newLogAuthor}
                                        onChange={(e) => setNewLogAuthor(e.target.value)}
                                        className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#064e3b]"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between gap-3 pt-2">
                                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-bold cursor-pointer hover:text-slate-900">
                                    <Camera size={14} className="text-slate-500" />
                                    <span>Attach Photo</span>
                                    <input type="file" className="hidden" onChange={() => toast.success('Photo attached!')} />
                                </label>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setShowAddModal(false)}
                                        className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-[#064e3b] hover:bg-[#047857] text-white shadow-xs"
                                    >
                                        Save Log
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DailyLogFeed;
