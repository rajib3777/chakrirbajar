import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';

const MOCK_JOBS = {
    1: { id: 1, title: 'সিনিয়র ওয়েব ডেভেলপার', location: 'ঢাকা', salary_range: '৳৮০,০০০ - ৳১,২০,০০০', employer_company: 'টেকনোভা সলিউশনস', employer_description: 'আমরা বাংলাদেশের একটি শীর্ষস্থানীয় প্রযুক্তি প্রতিষ্ঠান।', description: 'আমরা অভিজ্ঞ React ও Django ডেভেলপার খুঁজছি। প্রার্থীকে কমপক্ষে ৩ বছরের অভিজ্ঞতা থাকতে হবে। টিমওয়ার্কে দক্ষ হতে হবে এবং ইংরেজি যোগাযোগে পারদর্শী হতে হবে।', requirements: '• কমপক্ষে ৩ বছরের ওয়েব ডেভেলপমেন্টের অভিজ্ঞতা\n• React.js ও Django-তে পারদর্শিতা\n• Git সংস্করণ নিয়ন্ত্রণে দক্ষতা\n• ইংরেজিতে যোগাযোগে পারদর্শী\n• বি.এস.সি ইন কম্পিউটার সায়েন্স অথবা সমমান', job_type: 'Full Time' },
    2: { id: 2, title: 'ডিজিটাল মার্কেটিং ম্যানেজার', location: 'চট্টগ্রাম', salary_range: '৳৬০,০০০ - ৳৯০,০০০', employer_company: 'গ্রোথ মিডিয়া বাংলাদেশ', employer_description: 'ডিজিটাল মার্কেটিং সেবা প্রদানকারী প্রতিষ্ঠান।', description: 'সোশ্যাল মিডিয়া, SEO, এবং কন্টেন্ট মার্কেটিংয়ে অভিজ্ঞতাসম্পন্ন ব্যক্তি প্রয়োজন। প্রার্থীকে ক্লায়েন্ট ম্যানেজমেন্টে দক্ষ হতে হবে।', requirements: '• ২ বছরের ডিজিটাল মার্কেটিং অভিজ্ঞতা\n• Facebook Ads ও Google Ads-এ দক্ষতা\n• কন্টেন্ট ক্রিয়েশনে অভিজ্ঞতা\n• বিবিএ/এমবিএ (মার্কেটিং) বাধ্যতামূলক', job_type: 'Full Time' },
    3: { id: 3, title: 'UI/UX ডিজাইনার', location: 'ঢাকা', salary_range: '৳৫০,০০০ - ৳৭৫,০০০', employer_company: 'ক্রিয়েটিভ স্টুডিও ঢাকা', employer_description: 'শীর্ষস্থানীয় ডিজাইন এজেন্সি।', description: 'Figma, Adobe XD ব্যবহারে পারদর্শী ডিজাইনার প্রয়োজন। পোর্টফোলিও বাধ্যতামূলক। পণ্যের ব্যবহারকারী অভিজ্ঞতা উন্নয়নে উৎসাহী ব্যক্তি আবেদন করুন।', requirements: '• Figma, Adobe XD-তে দক্ষতা\n• ইউজার রিসার্চ অভিজ্ঞতা\n• প্রোটোটাইপিং দক্ষতা\n• পোর্টফোলিও বাধ্যতামূলক\n• বিএফএ/ডিজাইন ব্যাকগ্রাউন্ড অগ্রাধিকার', job_type: 'Full Time' },
};

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [message, setMessage] = useState('');
    const [applying, setApplying] = useState(false);
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`jobs/${id}/`)
            .then(res => setJob(res.data))
            .catch(() => setJob(MOCK_JOBS[id] || MOCK_JOBS[1]));
    }, [id]);

    const handleApply = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (!user.is_candidate) {
            setMessage('শুধুমাত্র চাকরিপ্রার্থীরা আবেদন করতে পারবেন।');
            return;
        }
        setApplying(true);
        try {
            await api.post('applications/', { job: id });
            setMessage('✅ আপনার আবেদন সফলভাবে জমা হয়েছে!');
        } catch (err) {
            // Check if backend returned a specific validation error
            const backendError = err.response?.data?.non_field_errors?.[0] || err.response?.data?.[0];
            const duplicateError = err.response?.data?.error;
            
            if (backendError || duplicateError) {
                setMessage(`⚠️ ${backendError || duplicateError}`);
            } else if (err.response?.status === 400) {
                setMessage('⚠️ আবেদন করার জন্য আপনার প্রোফাইল (সিভি ও এনআইডি) সম্পূর্ণ থাকতে হবে অথবা আপনি ইতিমধ্যে আবেদন করেছেন।');
            } else {
                setMessage('⚠️ দুঃখিত, আবেদন করা সম্ভব হয়নি। পরে আবার চেষ্টা করুন।');
            }
        }
        setApplying(false);
    };

    if (!job) return (
        <div className="container mt-50" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: '#888', fontSize: '16px' }}>লোড হচ্ছে...</p>
        </div>
    );

    return (
        <main className="main">
            {/* Top Banner */}
            <div style={{ background: 'linear-gradient(135deg,#3c65f5,#05c3ff)', padding: '40px 0' }}>
                <div className="container">
                    <nav style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginBottom: '12px' }}>
                        <Link to="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>হোম</Link>
                        {' › '}
                        <Link to="/jobs" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>চাকরি</Link>
                        {' › '}
                        <span style={{ color: '#fff' }}>{job.title}</span>
                    </nav>
                    <h1 style={{ color: '#fff', fontWeight: 700, fontSize: '28px', marginBottom: '8px' }}>{job.title}</h1>
                    <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px' }}>
                        🏢 {job.employer_company} &nbsp;·&nbsp; 📍 {job.location} &nbsp;·&nbsp; 💰 {job.salary_range}
                    </div>
                </div>
            </div>

            <section className="section-box mt-30 mb-60">
                <div className="container">
                    <div className="row">
                        {/* Main Content */}
                        <div className="col-lg-8 col-md-12">
                            <div style={{ background: '#fff', borderRadius: '12px', padding: '30px', border: '1px solid #e8e8e8', marginBottom: '20px' }}>
                                <h4 style={{ fontWeight: 600, marginBottom: '15px', borderBottom: '2px solid #e8e8e8', paddingBottom: '12px' }}>চাকরির বিবরণ</h4>
                                <p style={{ lineHeight: '1.8', color: '#555', whiteSpace: 'pre-line' }}>{job.description}</p>
                            </div>
                            <div style={{ background: '#fff', borderRadius: '12px', padding: '30px', border: '1px solid #e8e8e8', marginBottom: '20px' }}>
                                <h4 style={{ fontWeight: 600, marginBottom: '15px', borderBottom: '2px solid #e8e8e8', paddingBottom: '12px' }}>প্রয়োজনীয় যোগ্যতা</h4>
                                <p style={{ lineHeight: '2', color: '#555', whiteSpace: 'pre-line' }}>{job.requirements}</p>
                            </div>
                            {job.employer_description && (
                                <div style={{ background: '#f8faff', borderRadius: '12px', padding: '30px', border: '1px solid #e0e6f7' }}>
                                    <h4 style={{ fontWeight: 600, marginBottom: '15px', borderBottom: '2px solid #e0e6f7', paddingBottom: '12px' }}>কোম্পানি সম্পর্কে</h4>
                                    <p style={{ lineHeight: '1.8', color: '#555' }}>{job.employer_description}</p>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="col-lg-4 col-md-12 mt-30 mt-lg-0">
                            <div style={{ background: '#fff', borderRadius: '12px', padding: '30px', border: '1px solid #e8e8e8', position: 'sticky', top: '20px' }}>
                                {job.employer_logo && (
                                    <div className="text-center mb-20">
                                        <img src={job.employer_logo} alt="Logo" style={{ width: '80px', height: '80px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #eee' }} />
                                    </div>
                                )}
                                <h5 style={{ fontWeight: 600, marginBottom: '20px' }}>চাকরির সংক্ষিপ্ত তথ্য</h5>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ padding: '10px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>
                                        <span style={{ color: '#888', marginRight: '8px' }}>🏢</span>
                                        <strong>কোম্পানি:</strong> {job.employer_company}
                                    </li>
                                    {job.employer_website && (
                                        <li style={{ padding: '10px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>
                                            <span style={{ color: '#888', marginRight: '8px' }}>🌐</span>
                                            <strong>ওয়েবসাইট:</strong> <a href={job.employer_website.startsWith('http') ? job.employer_website : `https://${job.employer_website}`} target="_blank" rel="noreferrer" style={{ color: '#3c65f5' }}>ভিজিট করুন</a>
                                        </li>
                                    )}
                                    <li style={{ padding: '10px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>
                                        <span style={{ color: '#888', marginRight: '8px' }}>📍</span>
                                        <strong>অবস্থান:</strong> {job.location}
                                    </li>
                                    <li style={{ padding: '10px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' }}>
                                        <span style={{ color: '#888', marginRight: '8px' }}>💰</span>
                                        <strong>বেতন:</strong> {job.salary_range}
                                    </li>
                                    <li style={{ padding: '10px 0', fontSize: '14px' }}>
                                        <span style={{ color: '#888', marginRight: '8px' }}>⏰</span>
                                        <strong>ধরন:</strong> {job.job_type}
                                    </li>
                                </ul>

                                {message && (
                                    <div style={{
                                        padding: '12px 16px', borderRadius: '8px', marginBottom: '15px',
                                        background: message.startsWith('✅') ? '#e8f8e8' : '#fff8e8',
                                        color: message.startsWith('✅') ? '#2d7a2d' : '#a06000',
                                        fontSize: '13px', lineHeight: '1.5'
                                    }}>
                                        {message}
                                        {message.includes('সিভি') && (
                                            <div style={{ marginTop: '8px' }}>
                                                <Link to="/profile" style={{ color: '#3c65f5', fontWeight: 600 }}>প্রোফাইলে সিভি আপলোড করুন →</Link>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {user ? (
                                    <button
                                        onClick={handleApply}
                                        disabled={applying}
                                        className="btn btn-default w-100"
                                        style={{ marginTop: '10px', padding: '14px', fontSize: '16px', fontWeight: 600 }}
                                    >
                                        {applying ? 'আবেদন হচ্ছে...' : 'এখনই আবেদন করুন'}
                                    </button>
                                ) : (
                                    <Link to="/login" className="btn btn-default w-100" style={{ marginTop: '10px', padding: '14px', fontSize: '16px', fontWeight: 600, textAlign: 'center', display: 'block' }}>
                                        আবেদন করতে লগইন করুন
                                    </Link>
                                )}
                                <Link to="/jobs" className="btn btn-border w-100" style={{ marginTop: '10px', textAlign: 'center', display: 'block' }}>
                                    ← আরও চাকরি দেখুন
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default JobDetails;
