import React, { useState } from 'react';
import { 
    Clock, Users, AlertTriangle, MapPin, Calendar, 
    ArrowLeft, CheckCircle2, ChevronRight, ShieldAlert, Sparkles, Timer
} from 'lucide-react';
import Logo from '../../assets/images/Logo.png';
import toast from 'react-hot-toast';

const CrewPunchesBar = ({ 
    jobName = 'Soul Hair Salon', 
    location = '456 Main St, Vancouver, BC', 
    date = 'Thursday, Oct 24, 2026',
    onBack,
    isClockedIn: initialClockedIn = false
}) => {
    const [isClockedIn, setIsClockedIn] = useState(initialClockedIn);
    const [clockInTime, setClockInTime] = useState(initialClockedIn ? '8:05 AM' : null);
    const [showMissedPunchModal, setShowMissedPunchModal] = useState(false);

    // Crew members present on site
    const [crew, setCrew] = useState([
        { id: 1, name: 'Aman', role: 'Drywall Lead', time: '7:02 AM', status: 'active', avatarBg: 'bg-emerald-600' },
        { id: 2, name: 'Dev', role: 'Framer', time: '7:15 AM', status: 'active', avatarBg: 'bg-blue-600' },
        { id: 3, name: 'Raj', role: 'Project Manager', time: '7:30 AM', status: 'active', avatarBg: 'bg-purple-600' },
        { id: 4, name: 'Gurpreet', role: 'Finisher', time: '8:00 AM', status: 'active', avatarBg: 'bg-amber-600' }
    ]);

    const handlePunchToggle = () => {
        if (!isClockedIn) {
            const now = new Date();
            const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            setIsClockedIn(true);
            setClockInTime(timeStr);
            toast.success(`Clocked in at ${timeStr}! Punch recorded.`);
        } else {
            setIsClockedIn(false);
            setClockInTime(null);
            toast.success('Clocked out successfully! Shift logged.');
        }
    };

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden mb-6 transition-all">
            {/* Top Row: Branding, Project Title, Location & Punch In Action */}
            <div className="p-4 md:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-100 bg-white">
                {/* Left: Branding & Job Info */}
                <div className="flex items-center gap-4 flex-wrap">
                    {onBack && (
                        <button
                            onClick={onBack}
                            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all border border-slate-200/60"
                            title="Back to Projects"
                        >
                            <ArrowLeft size={18} />
                        </button>
                    )}

                    {/* Company Branding Logo */}
                    <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-slate-900 flex items-center justify-center p-1.5 shadow-xs overflow-hidden">
                            <img 
                                src={Logo} 
                                alt="Company Logo" 
                                className="h-full w-full object-contain brightness-0 invert"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.parentElement.innerText = 'KC';
                                }}
                            />
                        </div>
                        <div className="hidden sm:block border-r border-slate-200 h-8 pr-3 mr-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block leading-tight">Workspace</span>
                            <span className="text-xs font-black tracking-tight text-slate-800">KAAL OS</span>
                        </div>
                    </div>

                    {/* Project Title & Status */}
                    <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                            <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                                {jobName}
                            </h1>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Active Job
                            </span>
                        </div>

                        {/* Location and Date */}
                        <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 mt-1 flex-wrap">
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin size={13} className="text-slate-400 shrink-0" />
                                {location}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar size={13} className="text-slate-400 shrink-0" />
                                {date}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right: Primary Punch In Button */}
                <div className="flex items-center gap-3 self-stretch sm:self-auto justify-end">
                    <button
                        onClick={handlePunchToggle}
                        className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-xs ${
                            isClockedIn 
                                ? 'bg-amber-600 hover:bg-amber-700 text-white ring-2 ring-amber-300' 
                                : 'bg-[#064e3b] hover:bg-[#047857] text-white shadow-emerald-950/20 hover:shadow-md'
                        }`}
                    >
                        <Timer size={16} className={isClockedIn ? 'animate-spin' : ''} />
                        {isClockedIn ? `Punch Out (${clockInTime})` : 'Punch In'}
                    </button>
                </div>
            </div>

            {/* Bottom Row: Crew Status, On-site count, Clock-in times, Missed Punch Warning */}
            <div className="px-4 md:px-5 py-3 bg-slate-50/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
                {/* On-Site Workers Indicator & Crew Punches */}
                <div className="flex items-center gap-3 flex-wrap">
                    {/* On-Site Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs font-bold text-slate-700">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-4" />
                        <span className="text-slate-900 font-black">{crew.length}</span>
                        <span className="text-slate-500 text-[11px] font-semibold">on site</span>
                    </div>

                    {/* Crew Members with Clock-in Times */}
                    <div className="flex items-center gap-2 flex-wrap">
                        {crew.map((member) => (
                            <div 
                                key={member.id}
                                className="inline-flex items-center gap-2 bg-white px-2.5 py-1 rounded-lg border border-slate-200/70 shadow-2xs"
                            >
                                <span className={`w-5 h-5 rounded-full ${member.avatarBg} text-white text-[9px] font-black flex items-center justify-center`}>
                                    {member.name.charAt(0)}
                                </span>
                                <span className="font-bold text-slate-800 text-[11px]">{member.name}</span>
                                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                                    {member.time}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Missed Punch Warning Badge */}
                <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
                    <button
                        onClick={() => setShowMissedPunchModal(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 text-orange-800 border border-orange-200/90 hover:bg-orange-100 font-bold text-[11px] transition-colors shadow-2xs"
                        title="Click to view missed punch details"
                    >
                        <AlertTriangle size={13} className="text-orange-600 shrink-0" />
                        <span>Missed punch warning:</span>
                        <span className="underline decoration-orange-400 font-black">1 missed punch</span>
                    </button>
                </div>
            </div>

            {/* Missed Punch Modal */}
            {showMissedPunchModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
                        <div className="flex items-center gap-3 text-orange-700 mb-3">
                            <div className="p-2.5 rounded-xl bg-orange-100">
                                <ShieldAlert size={22} className="text-orange-600" />
                            </div>
                            <div>
                                <h3 className="font-black text-slate-900 text-base">Missed Punch Notification</h3>
                                <p className="text-xs text-slate-500">Attendance exception recorded</p>
                            </div>
                        </div>

                        <div className="bg-orange-50/80 border border-orange-200 rounded-xl p-3.5 text-xs text-slate-700 space-y-1.5 my-4">
                            <div className="flex justify-between">
                                <span className="font-bold text-slate-500">Worker:</span>
                                <span className="font-bold text-slate-900">Dev (Framer)</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-bold text-slate-500">Date:</span>
                                <span className="font-bold text-slate-900">Wednesday, Oct 23, 2026</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-bold text-slate-500">Type:</span>
                                <span className="font-bold text-orange-700">Missing Clock-Out (End of Shift)</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-bold text-slate-500">Recorded Clock-In:</span>
                                <span className="font-bold text-slate-900">7:10 AM</span>
                            </div>
                        </div>

                        <div className="flex justify-end gap-2.5 mt-5">
                            <button
                                onClick={() => setShowMissedPunchModal(false)}
                                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                            >
                                Dismiss
                            </button>
                            <button
                                onClick={() => {
                                    setShowMissedPunchModal(false);
                                    toast.success('Missed punch resolved for Dev.');
                                }}
                                className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-[#064e3b] hover:bg-[#047857] text-white transition-all shadow-xs"
                            >
                                Approve Adjustment
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CrewPunchesBar;
