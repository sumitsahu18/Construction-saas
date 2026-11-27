import React, { useState, useEffect } from 'react';
import { 
    MessageSquare, Send, CheckCircle2, AlertTriangle, 
    Clock, User, Paperclip, ChevronRight, CornerDownRight, Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

// Pin Discussion Data by Pin ID
const PIN_DISCUSSIONS = {
    12: {
        pinNumber: 12,
        status: 'blocked',
        statusLabel: 'Blocked #12',
        title: 'Shampoo Wall Layout Offset',
        location: 'Drawing A2.1 • Grid B2-B3',
        author: {
            name: 'Aman',
            role: 'Drywall Lead / Subcontractor',
            initials: 'AM',
            avatarBg: 'bg-emerald-600'
        },
        assignedTo: {
            name: 'Raj',
            role: 'Project Manager',
            initials: 'RP',
            avatarBg: 'bg-purple-600'
        },
        timestamp: 'Today at 9:42 AM',
        question: 'Can we shift the shampoo wall 3 inches?',
        details: 'The 4" main waste stack rough-in conflicts with our standard 3-5/8" metal stud layout near the main riser. Shifting 3" south clears the plumbing stack without reducing chair clearances.',
        replies: [
            {
                id: 1,
                author: {
                    name: 'Raj',
                    role: 'Project Manager',
                    initials: 'RP',
                    avatarBg: 'bg-purple-600'
                },
                timestamp: '10:05 AM',
                content: 'Checking with the MEP consultant and architect now. Do not sheet the framing until confirmed.'
            },
            {
                id: 2,
                author: {
                    name: 'Sarah Chen',
                    role: 'Architect / Design Lead',
                    initials: 'SC',
                    avatarBg: 'bg-blue-600'
                },
                timestamp: '11:18 AM',
                content: '3-inch shift south is approved. It maintains the 36" ADA passage clearance to the restroom. Addendum A-04 sketch will be uploaded shortly.'
            }
        ]
    },
    8: {
        pinNumber: 8,
        status: 'ready',
        statusLabel: 'Pin #8',
        title: 'Mirror Backing Verification',
        location: 'Drawing A2.1 • Grid A1-B1 (North Wall)',
        author: {
            name: 'Dev',
            role: 'Framer',
            initials: 'DV',
            avatarBg: 'bg-blue-600'
        },
        assignedTo: {
            name: 'Raj',
            role: 'Project Manager',
            initials: 'RP',
            avatarBg: 'bg-purple-600'
        },
        timestamp: 'Today at 8:15 AM',
        question: '3/4" continuous plywood backing verified for stations 1-6?',
        details: 'Backing installed between 48" and 84" AFF for custom LED backlit mirrors. Ready for electrical inspection before drywall closes.',
        replies: [
            {
                id: 1,
                author: {
                    name: 'Raj',
                    role: 'Project Manager',
                    initials: 'RP',
                    avatarBg: 'bg-purple-600'
                },
                timestamp: '9:00 AM',
                content: 'Inspected and verified. Proceed with calling the framing & backing inspection for today 2 PM.'
            }
        ]
    },
    5: {
        pinNumber: 5,
        status: 'inspection',
        statusLabel: 'Pin #5',
        title: 'Plumbing Stack Chase Riser',
        location: 'Drawing M1.0 • Grid C2',
        author: {
            name: 'Raj',
            role: 'Project Manager',
            initials: 'RP',
            avatarBg: 'bg-purple-600'
        },
        assignedTo: {
            name: 'Sukh',
            role: 'Plumbing Subcontractor',
            initials: 'SK',
            avatarBg: 'bg-amber-600'
        },
        timestamp: 'Yesterday at 3:40 PM',
        question: 'Pressure test scheduled for main drain lines',
        details: 'Water test on 4" DWV stack scheduled with city inspector for Monday at 9:00 AM. Plugs need to remain in place over the weekend.',
        replies: []
    },
    15: {
        pinNumber: 15,
        status: 'progress',
        statusLabel: 'Pin #15',
        title: 'Central Island Floor Conduit',
        location: 'Drawing E1.0 • Grid B2',
        author: {
            name: 'Sam',
            role: 'Electrician',
            initials: 'SM',
            avatarBg: 'bg-emerald-600'
        },
        assignedTo: {
            name: 'Dev',
            role: 'Framer',
            initials: 'DV',
            avatarBg: 'bg-blue-600'
        },
        timestamp: 'Yesterday at 11:20 AM',
        question: 'Floor trench ready for 1" PVC conduit run?',
        details: 'Need 1" dedicated conduit to center island styling units for dryer circuits.',
        replies: []
    }
};

const DrawingDiscussionPanel = ({ 
    selectedPin = 12, 
    onResolvePin,
    onPinChange 
}) => {
    const [discussions, setDiscussions] = useState(PIN_DISCUSSIONS);
    const [replyText, setReplyText] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const activeDiscussion = discussions[selectedPin] || discussions[12];

    const handleSendReply = (e) => {
        e?.preventDefault();
        if (!replyText.trim()) return;

        setSubmitting(true);
        const newReply = {
            id: Date.now(),
            author: {
                name: 'You (User)',
                role: 'Site Supervisor',
                initials: 'ME',
                avatarBg: 'bg-[#064e3b]'
            },
            timestamp: 'Just now',
            content: replyText.trim()
        };

        setDiscussions(prev => ({
            ...prev,
            [selectedPin]: {
                ...activeDiscussion,
                replies: [...(activeDiscussion.replies || []), newReply]
            }
        }));

        setReplyText('');
        setSubmitting(false);
        toast.success('Reply submitted to discussion thread!');
    };

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden flex flex-col h-full">
            {/* Header: Selected Pin & Assigned Badge */}
            <div className="p-4 border-b border-slate-100 bg-white">
                <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                    {/* Selected Pin Status Badge */}
                    <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider ${
                            activeDiscussion.status === 'blocked'
                                ? 'bg-orange-50 text-orange-800 border border-orange-300'
                                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                            <AlertTriangle size={13} className={activeDiscussion.status === 'blocked' ? 'text-orange-600' : 'text-emerald-600'} />
                            {activeDiscussion.statusLabel}
                        </span>
                        <span className="text-xs font-bold text-slate-700">
                            {activeDiscussion.title}
                        </span>
                    </div>

                    {/* Assigned Person Badge */}
                    <div className="flex items-center gap-2 bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-200/80">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Assigned:</span>
                        <div className="flex items-center gap-1.5">
                            <span className={`w-4 h-4 rounded-full ${activeDiscussion.assignedTo.avatarBg} text-white text-[8px] font-black flex items-center justify-center`}>
                                {activeDiscussion.assignedTo.initials}
                            </span>
                            <span className="text-xs font-bold text-slate-800">{activeDiscussion.assignedTo.name}</span>
                            <span className="text-[10px] text-slate-500 font-medium">({activeDiscussion.assignedTo.role})</span>
                        </div>
                    </div>
                </div>

                <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
                    <span>Location:</span>
                    <span className="font-mono text-slate-600 font-bold">{activeDiscussion.location}</span>
                </p>
            </div>

            {/* Discussion Thread Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[380px] md:max-h-[420px] bg-slate-50/50">
                {/* Main Question Card (e.g. Aman's Question) */}
                <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs">
                    {/* Author & Timestamp */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 rounded-full ${activeDiscussion.author.avatarBg} text-white font-black text-xs flex items-center justify-center shadow-xs`}>
                                {activeDiscussion.author.initials}
                            </div>
                            <div>
                                <span className="text-xs font-black text-slate-900 block leading-tight">
                                    {activeDiscussion.author.name}
                                </span>
                                <span className="text-[10px] font-medium text-slate-400 block">
                                    {activeDiscussion.author.role}
                                </span>
                            </div>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 font-medium">
                            {activeDiscussion.timestamp}
                        </span>
                    </div>

                    {/* Question Headline */}
                    <h3 className="text-sm md:text-base font-black text-slate-900 mt-2 mb-1.5 tracking-tight text-emerald-950">
                        "{activeDiscussion.question}"
                    </h3>

                    {/* Question Context / Details */}
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/80 p-2.5 rounded-lg border border-slate-100">
                        {activeDiscussion.details}
                    </p>
                </div>

                {/* Replies Thread */}
                {activeDiscussion.replies && activeDiscussion.replies.length > 0 && (
                    <div className="space-y-2.5 pl-2 border-l-2 border-slate-200">
                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 pl-2">
                            Discussion Thread ({activeDiscussion.replies.length} replies)
                        </div>

                        {activeDiscussion.replies.map((reply) => (
                            <div key={reply.id} className="bg-white rounded-xl p-3 border border-slate-200/70 shadow-2xs ml-2">
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-5 h-5 rounded-full ${reply.author.avatarBg} text-white font-black text-[9px] flex items-center justify-center`}>
                                            {reply.author.initials}
                                        </div>
                                        <span className="text-xs font-bold text-slate-800">{reply.author.name}</span>
                                        <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">({reply.author.role})</span>
                                    </div>
                                    <span className="text-[10px] font-mono text-slate-400 font-medium">{reply.timestamp}</span>
                                </div>
                                <p className="text-xs text-slate-700 leading-normal pl-7">
                                    {reply.content}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Reply Input Area & Action Button */}
            <div className="p-3.5 border-t border-slate-100 bg-white">
                <form onSubmit={handleSendReply} className="space-y-2.5">
                    <div className="relative">
                        <textarea
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                                    handleSendReply();
                                }
                            }}
                            placeholder="Write a reply or resolution... (Ctrl+Enter to send)"
                            rows={3}
                            className="w-full text-xs text-slate-800 placeholder-slate-400 bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#064e3b] focus:bg-white resize-none transition-all shadow-inner"
                        />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                            <span className="text-[11px] font-medium hidden sm:inline">Syncing with Drawing Pin #{selectedPin}</span>
                        </div>

                        {/* Dark Green Reply Action Button */}
                        <button
                            type="submit"
                            disabled={submitting || !replyText.trim()}
                            className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-[#064e3b] hover:bg-[#047857] disabled:opacity-50 text-white flex items-center gap-2 transition-all shadow-xs"
                        >
                            <Send size={13} />
                            <span>Reply</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DrawingDiscussionPanel;
