import React, { useState, useEffect } from 'react'
import { useInterview } from "../hooks/useInterview";
import { useParams } from 'react-router'

const NAV_ITEMS = [
    {
        id: 'technical',
        label: 'Technical Questions',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        )
    },
    {
        id: 'behavioral',
        label: 'Behavioral Questions',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        )
    },
    {
        id: 'roadmap',
        label: 'Road Map',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
        )
    },
]

const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false)

    return (
        <div className="rounded-2xl border border-white/30 bg-white/70 shadow-sm overflow-hidden">
            <div
                className="flex items-center gap-4 px-4 py-4 cursor-pointer hover:bg-white/80 transition"
                onClick={() => setOpen(o => !o)}
            >
                <span className="shrink-0 rounded-full bg-purple-100 text-purple-600 text-xs font-semibold px-3 py-1">
                    Q{index + 1}
                </span>

                <p className="flex-1 text-gray-700 font-medium">
                    {item.question}
                </p>

                <span
                    className={`text-purple-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </span>
            </div>

            {open && (
                <div className="px-4 pb-4 space-y-4 border-t border-gray-200/70 bg-white/60">
                    <div className="pt-4">
                        <span className="inline-block rounded-full bg-purple-100 text-purple-600 text-xs font-semibold px-3 py-1 mb-2">
                            Intention
                        </span>
                        <p className="text-gray-600 text-sm leading-6">
                            {item.intention}
                        </p>
                    </div>

                    <div>
                        <span className="inline-block rounded-full bg-teal-100 text-teal-600 text-xs font-semibold px-3 py-1 mb-2">
                            Model Answer
                        </span>
                        <p className="text-gray-600 text-sm leading-6">
                            {item.answer}
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className="rounded-2xl border border-white/30 bg-white/70 p-5 shadow-sm">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="rounded-full bg-purple-100 text-purple-600 text-xs font-semibold px-3 py-1">
                Day {day.day}
            </span>
            <h3 className="text-lg font-semibold text-gray-700">
                {day.focus}
            </h3>
        </div>

        <ul className="space-y-3">
            {day.tasks.map((task, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-600 text-sm leading-6">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-teal-500 shrink-0" />
                    <span>{task}</span>
                </li>
            ))}
        </ul>
    </div>
)

const Interview = () => {
    const [activeNav, setActiveNav] = useState('technical')
    const { report, getReportById, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        }
    }, [interviewId])

    if (loading || !report) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 px-4">
                <h1 className="text-xl md:text-2xl font-semibold text-gray-700 text-center">
                    Loading your interview plan...
                </h1>
            </main>
        )
    }

    const scoreColor =
        report.matchScore >= 80
            ? 'text-teal-600'
            : report.matchScore >= 60
                ? 'text-yellow-500'
                : 'text-pink-500'

    const scoreRingColor =
        report.matchScore >= 80
            ? 'border-teal-500'
            : report.matchScore >= 60
                ? 'border-yellow-400'
                : 'border-pink-400'

    return (
        <div className="min-h-screen bg-linear-to-r from-pink-200 via-purple-200 to-blue-200 px-4 py-6 md:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-[260px_1fr_280px] gap-6">

                {/* Left Nav */}
                <nav className="bg-white/60 backdrop-blur-xl border border-white/30 rounded-3xl p-5 shadow-xl h-fit">
                    <div className="space-y-3">
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                            Sections
                        </p>

                        {NAV_ITEMS.map(item => (
                            <button
                                key={item.id}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition ${
                                    activeNav === item.id
                                        ? 'bg-purple-100 text-purple-600 shadow-sm'
                                        : 'text-gray-600 hover:bg-purple-50'
                                }`}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span>{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => { getResumePdf(interviewId) }}
                        className="mt-6 w-full inline-flex items-center justify-center rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-semibold px-4 py-3 transition shadow-lg"
                    >
                        <svg
                            height={"0.8rem"}
                            style={{ marginRight: "0.8rem" }}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path>
                        </svg>
                        Download Resume
                    </button>
                </nav>

                {/* Center Content */}
                <main className="bg-white/50 backdrop-blur-xl border border-white/30 rounded-3xl p-6 md:p-8 shadow-xl">
                    {activeNav === 'technical' && (
                        <section>
                            <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-700">
                                    Technical Questions
                                </h2>
                                <span className="rounded-full bg-purple-100 text-purple-600 text-sm font-medium px-4 py-2">
                                    {report.technicalQuestions.length} questions
                                </span>
                            </div>

                            <div className="space-y-4">
                                {report.technicalQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'behavioral' && (
                        <section>
                            <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-700">
                                    Behavioral Questions
                                </h2>
                                <span className="rounded-full bg-purple-100 text-purple-600 text-sm font-medium px-4 py-2">
                                    {report.behavioralQuestions.length} questions
                                </span>
                            </div>

                            <div className="space-y-4">
                                {report.behavioralQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'roadmap' && (
                        <section>
                            <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-700">
                                    Preparation Road Map
                                </h2>
                                <span className="rounded-full bg-purple-100 text-purple-600 text-sm font-medium px-4 py-2">
                                    {report.preparationPlan.length}-day plan
                                </span>
                            </div>

                            <div className="space-y-4">
                                {report.preparationPlan.map((day) => (
                                    <RoadMapDay key={day.day} day={day} />
                                ))}
                            </div>
                        </section>
                    )}
                </main>

                {/* Right Sidebar */}
                <aside className="bg-white/60 backdrop-blur-xl border border-white/30 rounded-3xl p-6 shadow-xl h-fit">
                    <div className="text-center">
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                            Match Score
                        </p>

                        <div className={`mx-auto h-32 w-32 rounded-full border-[10px] ${scoreRingColor} bg-white/60 flex flex-col items-center justify-center shadow-sm`}>
                            <span className={`text-3xl font-bold ${scoreColor}`}>
                                {report.matchScore}
                            </span>
                            <span className={`text-sm font-semibold ${scoreColor}`}>
                                %
                            </span>
                        </div>

                        <p className="mt-4 text-sm text-gray-600">
                            Strong match for this role
                        </p>
                    </div>

                    <div className="my-6 border-t border-gray-200"></div>

                    <div>
                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                            Skill Gaps
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {report.skillGaps.map((gap, i) => (
                                <span
                                    key={i}
                                    className={`px-3 py-1.5 rounded-full text-sm font-medium border ${
                                        gap.severity === 'high'
                                            ? 'bg-pink-100 text-pink-600 border-pink-200'
                                            : gap.severity === 'medium'
                                                ? 'bg-yellow-100 text-yellow-600 border-yellow-200'
                                                : 'bg-purple-100 text-purple-600 border-purple-200'
                                    }`}
                                >
                                    {gap.skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}

export default Interview