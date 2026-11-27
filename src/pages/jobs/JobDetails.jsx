import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useClock } from '../../context/ClockContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';

// Subcomponents for the Single-Page Job Workspace
import CrewPunchesBar from '../../components/jobs/CrewPunchesBar';
import DrawingViewerSection from '../../components/jobs/DrawingViewerSection';
import DrawingDiscussionPanel from '../../components/jobs/DrawingDiscussionPanel';
import TasksInspectionsTable from '../../components/jobs/TasksInspectionsTable';
import DailyLogFeed from '../../components/jobs/DailyLogFeed';

const JobDetails = () => {
    const { projectId, jobId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { isClockedIn } = useClock ? useClock() : { isClockedIn: false };

    // Core Workspace State
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(false);
    
    // Active Drawing & Discussion Synchronization
    const [selectedDrawing, setSelectedDrawing] = useState('A2.1'); // 'A2.1', 'A1.0', 'M1.0', 'E1.0'
    const [selectedPin, setSelectedPin] = useState(12); // Pin 12 is the primary default
    const [highlightArea, setHighlightArea] = useState(true);

    const drawingSectionRef = useRef(null);

    // Fetch existing backend Job Data if available
    useEffect(() => {
        const fetchJob = async () => {
            if (!jobId) return;
            try {
                setLoading(true);
                const res = await api.get(`/jobs/${jobId}`);
                if (res.data) {
                    setJob(res.data);
                }
            } catch (err) {
                console.log('Using default reference job data:', err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [jobId]);

    // Critical Interaction: Clicking Blocked #12
    const handleHighlightBlocked12 = () => {
        // 1. Switch drawing to A2.1 (Partition Plan) if not already active
        if (selectedDrawing !== 'A2.1') {
            setSelectedDrawing('A2.1');
        }

        // 2. Highlight Pin 12
        setSelectedPin(12);
        setHighlightArea(true);

        // 3. Smooth scroll to Drawing and Discussion
        if (drawingSectionRef.current) {
            drawingSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        toast.success('Focused on Blocked #12: Shampoo Wall conflict');
    };

    const handleSelectPin = (pinId) => {
        setSelectedPin(pinId);
        setHighlightArea(pinId === 12);
    };

    const handleSelectDrawing = (drawingId) => {
        setSelectedDrawing(drawingId);
        // Default pin when switching drawings
        if (drawingId === 'A2.1') {
            setSelectedPin(12);
            setHighlightArea(true);
        } else if (drawingId === 'A1.0') {
            setSelectedPin(2);
            setHighlightArea(false);
        } else if (drawingId === 'M1.0') {
            setSelectedPin(5);
            setHighlightArea(false);
        } else if (drawingId === 'E1.0') {
            setSelectedPin(15);
            setHighlightArea(false);
        }
        toast(`Loaded Drawing ${drawingId}`, { icon: '📐' });
    };

    const handleBack = () => {
        if (projectId) {
            navigate(`/company-admin/projects/${projectId}`);
        } else {
            navigate('/company-admin/projects');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/60 pb-16 animate-fade-in font-sans text-slate-900">
            {/* Main Single Page Container */}
            <div className="max-w-[1600px] mx-auto px-3 sm:px-5 md:px-6 pt-4 md:pt-6 space-y-6">
                
                {/* 1. Project Header and Crew Punches (Top Horizontal Layout) */}
                <CrewPunchesBar 
                    jobName={job?.name || 'Soul Hair Salon'}
                    location={job?.location || '456 Main St, Vancouver, BC'}
                    date="Thursday, Oct 24, 2026"
                    onBack={handleBack}
                    isClockedIn={isClockedIn}
                />

                {/* 2. Main Drawing and Discussion Section (Two-Column Layout) */}
                <div 
                    ref={drawingSectionRef}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch"
                >
                    {/* Left Side: Drawing Viewer (Selector, Rev 3, Annotation Tools, Pins & Highlight) */}
                    <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
                        <DrawingViewerSection 
                            selectedDrawing={selectedDrawing}
                            onSelectDrawing={handleSelectDrawing}
                            selectedPin={selectedPin}
                            onSelectPin={handleSelectPin}
                            highlightArea={highlightArea}
                        />
                    </div>

                    {/* Right Side: Drawing Discussion (Pin #12, Aman's Question, Assigned, Reply) */}
                    <div className="lg:col-span-5 xl:col-span-4 flex flex-col">
                        <DrawingDiscussionPanel 
                            selectedPin={selectedPin}
                            onSelectPin={handleSelectPin}
                        />
                    </div>
                </div>

                {/* 3. Tasks & Inspections and Daily Log Section (Two-Column Layout Below Drawing) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">
                    {/* Left Column: Tasks and Inspections Table with "Show all 52 tasks" */}
                    <div className="lg:col-span-7 flex flex-col">
                        <TasksInspectionsTable 
                            onSelectPin={handleSelectPin}
                            onHighlightBlocked12={handleHighlightBlocked12}
                        />
                    </div>

                    {/* Right Column: Daily Log Section (Draft status, Add Note/Photo, Review & Submit) */}
                    <div className="lg:col-span-5 flex flex-col">
                        <DailyLogFeed 
                            onSelectPin={handleSelectPin}
                            onHighlightBlocked12={handleHighlightBlocked12}
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default JobDetails;
