import React, { useState, useRef } from 'react'
import { useInterview } from '../hooks/useInterview.jsx'
import { useNavigate } from 'react-router'

const Home = () => {
    const { loading, generateReport, reports } = useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const resumeInputRef = useRef()

    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[0]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        navigate(`/interview/${data._id}`)
    }

    if (loading) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 px-4">
                <h1 className="text-xl md:text-2xl font-semibold text-gray-700 text-center">
                    Loading your interview plan...
                </h1>
            </main>
        )
    }

    return (
        <div className="min-h-screen bg-linear-to-r from-pink-200 via-purple-200 to-blue-200 text-gray-700 px-4 py-8 md:px-8">
            
            {/* Page Header */}
            <header className="max-w-6xl mx-auto text-center mb-10">
                <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                    Create Your Custom{" "}
                    <span className="text-purple-500">Interview Plan</span>
                </h1>
                <p className="mt-4 text-sm md:text-base text-gray-500 max-w-2xl mx-auto">
                    Let our AI analyze the job requirements and your unique profile to build a winning strategy.
                </p>
            </header>

            {/* Main Card */}
            <div className="max-w-6xl mx-auto bg-white/60 border border-white/30 rounded-3xl shadow-2xl backdrop-blur-xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    
                    {/* Left Panel - Job Description */}
                    <div className="p-6 md:p-8">
                        <div className="flex items-center gap-3 mb-4 flex-wrap">
                            <span className="text-purple-500">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                </svg>
                            </span>
                            <h2 className="text-xl font-semibold text-gray-700">Target Job Description</h2>
                            <span className="px-3 py-1 text-xs font-medium rounded-full bg-pink-100 text-pink-500 border border-pink-200">
                                Required
                            </span>
                        </div>

                        <textarea
                            onChange={(e) => { setJobDescription(e.target.value) }}
                            className="w-full min-h-[300px] rounded-2xl border border-gray-200 bg-white/70 text-gray-700 placeholder:text-gray-400 p-4 outline-none focus:ring-2 focus:ring-purple-300 resize-none"
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={5000}
                        />

                        <div className="mt-2 text-right text-sm text-gray-500">
                            {jobDescription.length} / 5000 chars
                        </div>
                    </div>

                    {/* Right Panel - Profile */}
                    <div className="p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-white/30 bg-white/30">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-purple-500">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </span>
                            <h2 className="text-xl font-semibold text-gray-700">Your Profile</h2>
                        </div>

                        {/* Upload Resume */}
                        <div className="mb-6">
                            <label className="flex items-center gap-3 text-sm font-medium mb-3 text-gray-700">
                                Upload Resume
                                <span className="px-3 py-1 text-xs font-medium rounded-full bg-teal-100 text-teal-600 border border-teal-200">
                                    Best Results
                                </span>
                            </label>

                            <label
                                htmlFor="resume"
                                className="flex flex-col items-center justify-center text-center border-2 border-dashed border-purple-200 rounded-2xl p-8 cursor-pointer hover:bg-white/40 transition"
                            >
                                <span className="text-purple-500 mb-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="16 16 12 12 8 16" />
                                        <line x1="12" y1="12" x2="12" y2="21" />
                                        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                                    </svg>
                                </span>
                                <p className="font-medium text-gray-700">Click to upload or drag &amp; drop</p>
                                <p className="text-sm text-gray-500 mt-1">PDF or DOCX (Max 5MB)</p>
                                <input
                                    ref={resumeInputRef}
                                    hidden
                                    type="file"
                                    id="resume"
                                    name="resume"
                                    accept=".pdf,.docx"
                                />
                            </label>
                        </div>

                        {/* OR Divider */}
                        <div className="relative my-6">
                            <div className="border-t border-gray-200"></div>
                            <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-white/80 px-4 text-sm text-gray-500">
                                OR
                            </span>
                        </div>

                        {/* Quick Self Description */}
                        <div className="mb-6">
                            <label
                                htmlFor="selfDescription"
                                className="block text-sm font-medium mb-3 text-gray-700"
                            >
                                Quick Self-Description
                            </label>
                            <textarea
                                onChange={(e) => { setSelfDescription(e.target.value) }}
                                id="selfDescription"
                                name="selfDescription"
                                className="w-full min-h-[140px] rounded-2xl border border-gray-200 bg-white/70 text-gray-700 placeholder:text-gray-400 p-4 outline-none focus:ring-2 focus:ring-purple-300 resize-none"
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        {/* Info Box */}
                        <div className="flex items-start gap-3 rounded-2xl border border-purple-200 bg-purple-100/70 p-4">
                            <span className="text-purple-500 mt-0.5">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" stroke="#ffffff" strokeWidth="2" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" stroke="#ffffff" strokeWidth="2" />
                                </svg>
                            </span>
                            <p className="text-sm text-gray-700">
                                Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Card Footer */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/30 px-6 md:px-8 py-5 bg-white/30">
                    <span className="text-sm text-gray-500">
                        AI-Powered Strategy Generation • Approx 30s
                    </span>
                    <button
                        onClick={handleGenerateReport}
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 transition shadow-lg"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                        </svg>
                        Generate My Interview Strategy
                    </button>
                </div>
            </div>

            {/* Recent Reports */}
            {reports.length > 0 && (
                <section className="max-w-6xl mx-auto mt-10">
                    <h2 className="text-2xl font-semibold mb-5 text-gray-700">My Recent Interview Plans</h2>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {reports.map((report) => (
                            <li
                                key={report._id}
                                onClick={() => navigate(`/interview/${report._id}`)}
                                className="cursor-pointer rounded-2xl border border-white/30 bg-white/40 p-5 hover:bg-white/60 transition"
                            >
                                <h3 className="text-lg font-semibold mb-2 text-gray-700">
                                    {report.title || 'Untitled Position'}
                                </h3>
                                <p className="text-sm text-gray-500 mb-2">
                                    Generated on {new Date(report.createdAt).toLocaleDateString()}
                                </p>
                                <p
                                    className={`text-sm font-semibold ${
                                        report.matchScore >= 80
                                            ? 'text-teal-600'
                                            : report.matchScore >= 60
                                            ? 'text-yellow-500'
                                            : 'text-pink-500'
                                    }`}
                                >
                                    Match Score: {report.matchScore}%
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Footer */}
            <footer className="max-w-6xl mx-auto mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                <a href="#" className="hover:text-purple-500 transition">Privacy Policy</a>
                <a href="#" className="hover:text-purple-500 transition">Terms of Service</a>
                <a href="#" className="hover:text-purple-500 transition">Help Center</a>
            </footer>
        </div>
    )
}

export default Home