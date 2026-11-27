import React, { useState } from 'react';
import { 
    CheckCircle2, Clock, AlertTriangle, ChevronDown, ChevronUp, 
    Calendar, User, Filter, Search, Check, AlertCircle, ArrowUpRight
} from 'lucide-react';

// 52 realistic tasks for interior commercial construction fit-out
const ALL_TASKS_DATA = [
    {
        id: 1,
        title: 'Frame shampoo wall',
        pinRef: 12,
        isBlocked: true,
        assignedTo: { name: 'Aman', role: 'Drywall Lead', avatarBg: 'bg-emerald-600' },
        schedule: 'Today',
        status: 'blocked',
        statusText: 'Blocked #12'
    },
    {
        id: 2,
        title: 'Check mirror backing',
        pinRef: 8,
        isBlocked: false,
        assignedTo: { name: 'Dev', role: 'Framer', avatarBg: 'bg-blue-600' },
        schedule: 'Today',
        status: 'ready',
        statusText: 'Ready'
    },
    {
        id: 3,
        title: 'Plumbing inspection',
        pinRef: 5,
        isBlocked: false,
        assignedTo: { name: 'Raj', role: 'PM', avatarBg: 'bg-purple-600' },
        schedule: 'Monday 9 AM',
        status: 'inspection',
        statusText: 'Scheduled'
    },
    {
        id: 4,
        title: 'Electrical rough-in check',
        pinRef: 15,
        isBlocked: false,
        assignedTo: { name: 'Sam', role: 'Electrician', avatarBg: 'bg-amber-600' },
        schedule: 'Today 4:00 PM',
        status: 'progress',
        statusText: 'In Progress'
    },
    {
        id: 5,
        title: 'Drywall taping & first mud coat',
        pinRef: null,
        isBlocked: false,
        assignedTo: { name: 'Gurpreet', role: 'Finisher', avatarBg: 'bg-indigo-600' },
        schedule: 'Tomorrow',
        status: 'pending',
        statusText: 'Pending'
    },
    {
        id: 6,
        title: 'HVAC supply ducting in styling area',
        pinRef: null,
        isBlocked: false,
        assignedTo: { name: 'Sukh', role: 'Mechanical', avatarBg: 'bg-slate-600' },
        schedule: 'Oct 25',
        status: 'progress',
        statusText: 'In Progress'
    },
    {
        id: 7,
        title: 'Waterline insulation & pressure test',
        pinRef: 5,
        isBlocked: false,
        assignedTo: { name: 'Sukh', role: 'Plumbing', avatarBg: 'bg-slate-600' },
        schedule: 'Oct 25',
        status: 'pending',
        statusText: 'Pending'
    },
    {
        id: 8,
        title: 'Install shampoo bowl backing plates',
        pinRef: 12,
        isBlocked: true,
        assignedTo: { name: 'Aman', role: 'Drywall Lead', avatarBg: 'bg-emerald-600' },
        schedule: 'Waiting #12',
        status: 'blocked',
        statusText: 'Blocked #12'
    },
    {
        id: 9,
        title: 'Storefront perimeter caulking & seal',
        pinRef: 2,
        isBlocked: false,
        assignedTo: { name: 'Dev', role: 'Framer', avatarBg: 'bg-blue-600' },
        schedule: 'Oct 26',
        status: 'pending',
        statusText: 'Pending'
    },
    {
        id: 10,
        title: 'Restroom exhaust fan vent connection',
        pinRef: null,
        isBlocked: false,
        assignedTo: { name: 'Sam', role: 'Electrician', avatarBg: 'bg-amber-600' },
        schedule: 'Oct 26',
        status: 'pending',
        statusText: 'Pending'
    },
    {
        id: 11,
        title: 'Ceiling T-bar grid alignment',
        pinRef: null,
        isBlocked: false,
        assignedTo: { name: 'Gurpreet', role: 'Finisher', avatarBg: 'bg-indigo-600' },
        schedule: 'Oct 27',
        status: 'pending',
        statusText: 'Pending'
    },
    {
        id: 12,
        title: 'Tile backer board in wash station',
        pinRef: 12,
        isBlocked: true,
        assignedTo: { name: 'Aman', role: 'Framer', avatarBg: 'bg-emerald-600' },
        schedule: 'Waiting #12',
        status: 'blocked',
        statusText: 'Blocked #12'
    },
    {
        id: 13,
        title: 'Styling mirror backlight conduit drop',
        pinRef: 8,
        isBlocked: false,
        assignedTo: { name: 'Sam', role: 'Electrician', avatarBg: 'bg-amber-600' },
        schedule: 'Oct 27',
        status: 'ready',
        statusText: 'Ready'
    },
    {
        id: 14,
        title: 'In-wall plumbing rough-in signoff',
        pinRef: 5,
        isBlocked: false,
        assignedTo: { name: 'Raj', role: 'PM', avatarBg: 'bg-purple-600' },
        schedule: 'Oct 28 10 AM',
        status: 'inspection',
        statusText: 'Inspection'
    },
    {
        id: 15,
        title: 'Drywall corner bead installation',
        pinRef: null,
        isBlocked: false,
        assignedTo: { name: 'Gurpreet', role: 'Finisher', avatarBg: 'bg-indigo-600' },
        schedule: 'Oct 28',
        status: 'pending',
        statusText: 'Pending'
    },
    // Remaining completed and future tasks to make total 52
    ...Array.from({ length: 37 }).map((_, index) => {
        const idx = index + 16;
        const isCompleted = idx <= 35;
        return {
            id: idx,
            title: isCompleted 
                ? `Completed Task #${idx}: Structural check & site prep ${idx}` 
                : `Upcoming Phase #${idx}: Final finishes, hardware & trim ${idx}`,
            pinRef: null,
            isBlocked: false,
            assignedTo: { 
                name: ['Aman', 'Dev', 'Raj', 'Sam', 'Gurpreet'][idx % 5], 
                role: 'Trade Tech',
                avatarBg: ['bg-emerald-600', 'bg-blue-600', 'bg-purple-600', 'bg-amber-600', 'bg-indigo-600'][idx % 5]
            },
            schedule: isCompleted ? 'Completed' : `Nov ${idx - 25}`,
            status: isCompleted ? 'completed' : 'pending',
            statusText: isCompleted ? 'Completed' : 'Upcoming'
        };
    })
];

const TasksInspectionsTable = ({ 
    onSelectPin,
    onHighlightBlocked12 
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [filter, setFilter] = useState('all'); // 'all', 'blocked', 'inspection', 'pending'

    const filteredTasks = ALL_TASKS_DATA.filter(task => {
        if (filter === 'blocked') return task.status === 'blocked';
        if (filter === 'inspection') return task.status === 'inspection';
        if (filter === 'pending') return task.status === 'pending' || task.status === 'progress';
        return true;
    });

    const displayTasks = isExpanded ? filteredTasks : filteredTasks.slice(0, 5);

    const handleBlockedClick = (pinRef) => {
        if (onHighlightBlocked12) {
            onHighlightBlocked12();
        } else if (onSelectPin) {
            onSelectPin(pinRef || 12);
        }
    };

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden flex flex-col">
            {/* Table Header & Controls */}
            <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
                <div>
                    <h2 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
                        <span>Tasks & Inspections</span>
                        <span className="text-xs font-bold text-slate-400 font-mono">
                            ({ALL_TASKS_DATA.length} total)
                        </span>
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                        Schedule and active site deliverables
                    </p>
                </div>

                {/* Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                            filter === 'all'
                                ? 'bg-slate-900 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                        }`}
                    >
                        All ({ALL_TASKS_DATA.length})
                    </button>
                    <button
                        onClick={() => setFilter('blocked')}
                        className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                            filter === 'blocked'
                                ? 'bg-orange-600 text-white shadow-xs'
                                : 'bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200'
                        }`}
                    >
                        Blocked (3)
                    </button>
                    <button
                        onClick={() => setFilter('inspection')}
                        className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                            filter === 'inspection'
                                ? 'bg-purple-600 text-white shadow-xs'
                                : 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200'
                        }`}
                    >
                        Inspections (2)
                    </button>
                </div>
            </div>

            {/* Tasks Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-black uppercase tracking-wider text-slate-400">
                            <th className="py-3 px-4">Work / Task Name</th>
                            <th className="py-3 px-4">Assigned Person</th>
                            <th className="py-3 px-4">Due Date / Schedule</th>
                            <th className="py-3 px-4 text-right">Task Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                        {displayTasks.map((task) => {
                            const isBlockedRow = task.status === 'blocked';

                            return (
                                <tr 
                                    key={task.id} 
                                    className={`transition-colors ${
                                        isBlockedRow 
                                            ? 'bg-orange-50/40 hover:bg-orange-50/70' 
                                            : 'hover:bg-slate-50/60'
                                    }`}
                                >
                                    {/* Task Name */}
                                    <td className="py-3.5 px-4 font-bold text-slate-800">
                                        <div className="flex items-center gap-2">
                                            {isBlockedRow ? (
                                                <AlertTriangle size={15} className="text-orange-600 shrink-0" />
                                            ) : task.status === 'completed' ? (
                                                <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                                            ) : task.status === 'inspection' ? (
                                                <Calendar size={15} className="text-purple-600 shrink-0" />
                                            ) : (
                                                <Clock size={15} className="text-slate-400 shrink-0" />
                                            )}
                                            <span className={task.status === 'completed' ? 'line-through text-slate-400' : ''}>
                                                {task.title}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Assigned Person */}
                                    <td className="py-3.5 px-4 text-slate-600">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-5 h-5 rounded-full ${task.assignedTo.avatarBg} text-white font-black text-[9px] flex items-center justify-center shrink-0`}>
                                                {task.assignedTo.name.charAt(0)}
                                            </div>
                                            <span className="font-semibold text-slate-800">{task.assignedTo.name}</span>
                                        </div>
                                    </td>

                                    {/* Schedule / Due Date */}
                                    <td className="py-3.5 px-4 font-medium text-slate-600">
                                        <span className={`inline-flex items-center gap-1.5 ${
                                            task.schedule === 'Today' ? 'font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100' : ''
                                        }`}>
                                            {task.schedule}
                                        </span>
                                    </td>

                                    {/* Task Status */}
                                    <td className="py-3.5 px-4 text-right">
                                        {isBlockedRow ? (
                                            <button
                                                onClick={() => handleBlockedClick(task.pinRef)}
                                                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-300 hover:bg-orange-200 transition-all shadow-xs animate-pulse"
                                                title="Click to highlight on drawing and open discussion"
                                            >
                                                <span>{task.statusText}</span>
                                                <ArrowUpRight size={13} className="text-orange-700" />
                                            </button>
                                        ) : task.status === 'ready' ? (
                                            <button 
                                                onClick={() => task.pinRef && onSelectPin && onSelectPin(task.pinRef)}
                                                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
                                            >
                                                {task.statusText}
                                                {task.pinRef && <span className="font-mono text-[10px]">#{task.pinRef}</span>}
                                            </button>
                                        ) : task.status === 'inspection' ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
                                                {task.statusText}
                                            </span>
                                        ) : task.status === 'completed' ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                                {task.statusText}
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                                                {task.statusText}
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Expand / Collapse Control: "Show all 52 tasks" */}
            <div className="p-3 border-t border-slate-100 bg-slate-50/60 flex items-center justify-center">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 transition-all"
                >
                    {isExpanded ? (
                        <>
                            <span>Collapse to top tasks</span>
                            <ChevronUp size={15} />
                        </>
                    ) : (
                        <>
                            <span>Show all {ALL_TASKS_DATA.length} tasks ({ALL_TASKS_DATA.length - 5} more)</span>
                            <ChevronDown size={15} />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default TasksInspectionsTable;
