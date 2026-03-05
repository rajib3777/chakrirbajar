import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api';

const MOCK_JOBS = [
    { id: 1, title: 'সিনিয়র ওয়েব ডেভেলপার', location: 'ঢাকা', salary: '৳৮০,০০০ - ৳১,২০,০০০', employer_details: { company_name: 'টেকনোভা সলিউশনস' }, description: 'আমরা অভিজ্ঞ React ও Django ডেভেলপার খুঁজছি।', created_at: '2026-03-04' },
    { id: 2, title: 'ডিজিটাল মার্কেটিং ম্যানেজার', location: 'চট্টগ্রাম', salary: '৳৬০,০০০ - ৳৯০,০০০', employer_details: { company_name: 'গ্রোথ মিডিয়া বাংলাদেশ' }, description: 'সোশ্যাল মিডিয়া, SEO, এবং কন্টেন্ট মার্কেটিং।', created_at: '2026-03-03' },
    { id: 3, title: 'UI/UX ডিজাইনার', location: 'ঢাকা', salary: '৳৫০,০০০ - ৳৭৫,০০০', employer_details: { company_name: 'ক্রিয়েটিভ স্টুডিও ঢাকা' }, description: 'Figma, Adobe XD ব্যবহারে পারদর্শী ডিজাইনার।', created_at: '2026-03-03' },
    { id: 4, title: 'অ্যাকাউন্ট্যান্ট', location: 'সিলেট', salary: '৳৪০,০০০ - ৳৬০,০০০', employer_details: { company_name: 'প্রগতি ট্রেডিং কর্পোরেশন' }, description: 'CA/CMA ডিগ্রিধারী অ্যাকাউন্ট্যান্ট।', created_at: '2026-03-02' },
    { id: 5, title: 'প্রাথমিক বিদ্যালয়ের শিক্ষক', location: 'রাজশাহী', salary: '৳৩০,০০০ - ৳৪৫,০০০', employer_details: { company_name: 'সানরাইজ একাডেমি' }, description: 'বাংলা ও গণিতে বি.এড ডিগ্রিধারী শিক্ষক।', created_at: '2026-03-01' },
    { id: 6, title: 'কাস্টমার সাপোর্ট এক্সিকিউটিভ', location: 'ঢাকা', salary: '৳২৫,০০০ - ৳৩৫,০০০', employer_details: { company_name: 'শপিজেন ই-কমার্স' }, description: 'গ্রাহক সেবায় ভালো যোগাযোগ দক্ষতাসম্পন্ন ব্যক্তি।', created_at: '2026-03-01' },
    { id: 7, title: 'সফটওয়্যার ইঞ্জিনিয়ার', location: 'ঢাকা', salary: '৳৯০,০০০ - ৳১,৫০,০০০', employer_details: { company_name: 'ব্র্যাক আইটি' }, description: 'Java বা Python-এ দক্ষ সফটওয়্যার ইঞ্জিনিয়ার।', created_at: '2026-02-28' },
    { id: 8, title: 'গ্রাফিক ডিজাইনার', location: 'খুলনা', salary: '৳২৫,০০০ - ৳৪০,০০০', employer_details: { company_name: 'আর্ট হাউস বাংলা' }, description: 'Adobe Illustrator ও Photoshop-এ দক্ষ।', created_at: '2026-02-27' },
    { id: 9, title: 'ব্যাংক অফিসার', location: 'ঢাকা', salary: '৳৪৫,০০০ - ৳৭০,০০০', employer_details: { company_name: 'ডাচ-বাংলা ব্যাংক লিমিটেড' }, description: 'ব্যাংকিংয়ে অভিজ্ঞতাসম্পন্ন গ্র্যাজুয়েট।', created_at: '2026-02-26' },
];

const FILTERS = ['সব', 'ঢাকা', 'চট্টগ্রাম', 'সিলেট', 'রাজশাহী', 'খুলনা'];

const Jobs = () => {
    const [searchParams] = useSearchParams();
    const [jobs, setJobs] = useState([]);
    const [filter, setFilter] = useState(searchParams.get('location') || 'সব');
    const [search, setSearch] = useState(searchParams.get('q') || '');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('jobs/')
            .then(res => {
                const data = res.data.results || res.data;
                setJobs(data.length > 0 ? data : MOCK_JOBS);
            })
            .catch(() => setJobs(MOCK_JOBS))
            .finally(() => setLoading(false));
    }, []);

    const filtered = jobs.filter(job => {
        const matchFilter = filter === 'সব' || job.location === filter;
        const matchSearch = search === '' || job.title.toLowerCase().includes(search.toLowerCase()) ||
            (job.employer_details?.company_name || '').toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });

    return (
        <main className="main">
            {/* Search Banner */}
            <div style={{ background: 'linear-gradient(135deg,#3c65f5,#05c3ff)', padding: '50px 0 40px' }}>
                <div className="container text-center">
                    <h2 style={{ color: '#fff', fontWeight: 700, marginBottom: '8px' }}>সব চাকরির তালিকা</h2>
                    <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '24px' }}>আপনার পছন্দের চাকরি খুঁজুন</p>
                    <div className="d-flex justify-content-center" style={{ gap: '10px', flexWrap: 'wrap' }}>
                        <input
                            type="text"
                            className="form-input input-keysearch"
                            placeholder="চাকরির নাম বা কোম্পানি..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            style={{ maxWidth: '400px', flex: 1 }}
                        />
                        <button
                            className="btn"
                            onClick={() => {/* Filtering is already reactive to 'search' state */ }}
                            style={{ background: '#fff', color: '#3c65f5', fontWeight: 600, padding: '0 30px' }}
                        >
                            খুঁজুন
                        </button>
                    </div>
                </div>
            </div>

            <section className="section-box mt-30">
                <div className="container">
                    {/* Filter Tabs */}
                    <div className="d-flex mb-30" style={{ gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <span style={{ fontWeight: 600, color: '#555' }}>ফিল্টার:</span>
                        {FILTERS.map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                style={{
                                    padding: '6px 18px', borderRadius: '20px', border: '1px solid',
                                    borderColor: filter === f ? '#3c65f5' : '#ddd',
                                    background: filter === f ? '#3c65f5' : '#fff',
                                    color: filter === f ? '#fff' : '#555',
                                    cursor: 'pointer', fontSize: '14px', fontWeight: filter === f ? 600 : 400
                                }}
                            >
                                {f}
                            </button>
                        ))}
                        <span style={{ marginLeft: 'auto', color: '#888', fontSize: '14px' }}>
                            <strong style={{ color: '#3c65f5' }}>{filtered.length}</strong> টি চাকরি পাওয়া গেছে
                        </span>
                    </div>

                    {loading ? (
                        <div className="text-center py-50"><p>লোড হচ্ছে...</p></div>
                    ) : filtered.length === 0 ? (
                        <div className="text-center py-50">
                            <p style={{ color: '#888', fontSize: '16px' }}>কোনো চাকরি পাওয়া যায়নি।</p>
                        </div>
                    ) : (
                        <div className="row">
                            {filtered.map(job => (
                                <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12 mb-30" key={job.id}>
                                    <div className="card-grid-2 hover-up" style={{
                                        borderRadius: '12px', border: '1px solid #e8e8e8', padding: '24px',
                                        height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                                        transition: 'all 0.3s'
                                    }}>
                                        <div>
                                            <div className="d-flex align-items-center mb-15">
                                                <div style={{
                                                    width: '44px', height: '44px', borderRadius: '8px', background: '#e8f0ff',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    marginRight: '12px', fontWeight: 700, fontSize: '18px', color: '#3c65f5', flexShrink: 0
                                                }}>
                                                    {(job.employer_details?.company_name || 'J')[0]}
                                                </div>
                                                <div>
                                                    <p style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>{job.employer_details?.company_name || 'কোম্পানি'}</p>
                                                    <span style={{ fontSize: '11px', background: '#e8f0ff', color: '#3c65f5', padding: '2px 8px', borderRadius: '4px' }}>পূর্ণকালীন</span>
                                                </div>
                                            </div>
                                            <h5 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '10px' }}>
                                                <Link to={`/job/${job.id}`} style={{ color: '#333', textDecoration: 'none' }}>{job.title}</Link>
                                            </h5>
                                            <p style={{ fontSize: '13px', color: '#888', lineHeight: '1.6', marginBottom: '15px' }}>
                                                {job.description?.substring(0, 85)}...
                                            </p>
                                        </div>
                                        <div>
                                            <div className="d-flex mb-15" style={{ gap: '16px', flexWrap: 'wrap' }}>
                                                <span style={{ fontSize: '12px', color: '#555' }}>📍 {job.location}</span>
                                                <span style={{ fontSize: '12px', color: '#3c65f5', fontWeight: 600 }}>💰 {job.salary}</span>
                                            </div>
                                            <Link to={`/job/${job.id}`} className="btn btn-apply-now w-100" style={{ textAlign: 'center', display: 'block' }}>
                                                বিস্তারিত দেখুন
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Jobs;
