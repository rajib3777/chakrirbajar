import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import CountUpNumber from '../components/CountUpNumber/CountUpNumber';

const MOCK_JOBS = [
    { id: 1, title: 'সিনিয়র ওয়েব ডেভেলপার', location: 'ঢাকা', salary: '৳৮০,০০০ - ৳১,২০,০০০', employer_details: { company_name: 'টেকনোভা সলিউশনস' }, description: 'আমরা অভিজ্ঞ React ও Django ডেভেলপার খুঁজছি। প্রার্থীকে কমপক্ষে ৩ বছরের অভিজ্ঞতা থাকতে হবে।' },
    { id: 2, title: 'ডিজিটাল মার্কেটিং ম্যানেজার', location: 'চট্টগ্রাম', salary: '৳৬০,০০০ - ৳৯০,০০০', employer_details: { company_name: 'গ্রোথ মিডিয়া বাংলাদেশ' }, description: 'সোশ্যাল মিডিয়া, SEO, এবং কন্টেন্ট মার্কেটিংয়ে অভিজ্ঞতাসম্পন্ন ব্যক্তি প্রয়োজন।' },
    { id: 3, title: 'UI/UX ডিজাইনার', location: 'ঢাকা', salary: '৳৫০,০০০ - ৳৭৫,০০০', employer_details: { company_name: 'ক্রিয়েটিভ স্টুডিও ঢাকা' }, description: 'Figma, Adobe XD ব্যবহারে পারদর্শী ডিজাইনার প্রয়োজন। পোর্টফোলিও বাধ্যতামূলক।' },
    { id: 4, title: 'অ্যাকাউন্ট্যান্ট', location: 'সিলেট', salary: '৳৪০,০০০ - ৳৬০,০০০', employer_details: { company_name: 'প্রগতি ট্রেডিং কর্পোরেশন' }, description: 'CA/CMA ডিগ্রিধারী অ্যাকাউন্ট্যান্ট প্রয়োজন। ট্যাক্স ও অডিটের অভিজ্ঞতা থাকতে হবে।' },
    { id: 5, title: 'প্রাথমিক বিদ্যালয়ের শিক্ষক', location: 'রাজশাহী', salary: '৳৩০,০০০ - ৳৪৫,০০০', employer_details: { company_name: 'সানরাইজ একাডেমি' }, description: 'বাংলা ও গণিতে বি.এড ডিগ্রিধারী শিক্ষক প্রয়োজন। ২ বছরের অভিজ্ঞতা থাকলে অগ্রাধিকার।' },
    { id: 6, title: 'কাস্টমার সাপোর্ট এক্সিকিউটিভ', location: 'ঢাকা', salary: '৳২৫,০০০ - ৳৩৫,০০০', employer_details: { company_name: 'শপিজেন ই-কমার্স' }, description: 'গ্রাহক সেবায় ভালো যোগাযোগ দক্ষতাসম্পন্ন ব্যক্তি প্রয়োজন। ইংরেজি ও বাংলায় পারদর্শী হতে হবে।' },
];

const CATEGORIES = [
    { icon: '/assets/imgs/theme/icons/marketing.svg', name: 'মার্কেটিং ও যোগাযোগ', count: '১৫৬' },
    { icon: '/assets/imgs/theme/icons/content-writer.svg', name: 'কন্টেন্ট রাইটার', count: '২৬৮' },
    { icon: '/assets/imgs/theme/icons/marketing-director.svg', name: 'ম্যানেজমেন্ট ডিরেক্টর', count: '১৪৫' },
    { icon: '/assets/imgs/theme/icons/system-analyst.svg', name: 'সিস্টেম অ্যানালিস্ট', count: '২৩৬' },
    { icon: '/assets/imgs/theme/icons/business-development.svg', name: 'ডিজিটাল ডিজাইনার', count: '৫৬' },
    { icon: '/assets/imgs/theme/icons/proof-reading.svg', name: 'মার্কেট রিসার্চ', count: '১৬৮' },
    { icon: '/assets/imgs/theme/icons/testing.svg', name: 'হিউম্যান রিসোর্স', count: '৬২৮' },
];

const Home = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchText, setSearchText] = useState('');
    const [searchLocation, setSearchLocation] = useState('সব জেলা');
    const [activeFaq, setActiveFaq] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('jobs/')
            .then(res => {
                const data = res.data.results || res.data;
                setJobs(data.length > 0 ? data : MOCK_JOBS);
            })
            .catch(() => setJobs(MOCK_JOBS))
            .finally(() => setLoading(false));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchText) params.set('q', searchText);
        if (searchLocation && searchLocation !== 'সব জেলা') params.set('location', searchLocation);
        navigate(`/jobs?${params.toString()}`);
    };

    return (
        <main className="main">
            {/* Hero Section */}
            <section className="section-box">
                <div className="banner-hero banner-homepage-3">
                    <div className="banner-inner">
                        <div className="row align-items-center">
                            <div className="col-lg-7">
                                <div className="block-banner">
                                    <span className="text-small-primary text-small-primary--disk text-uppercase wow animate__animated animate__fadeInUp">বাংলাদেশের সেরা জব পোর্টাল — চাকরিরবাজার</span>
                                    <h1 className="heading-banner wow animate__animated animate__fadeInUp" style={{ fontSize: '42px', lineHeight: '1.3' }}>
                                        আপনার স্বপ্নের চাকরি<br />খুঁজে নিন সহজেই
                                    </h1>
                                    <div className="banner-description mt-20 wow animate__animated animate__fadeInUp" style={{ fontSize: '16px', color: '#888' }}>
                                        প্রতিদিন হাজারো নিয়োগকর্তা এই প্ল্যাটফর্মে চাকরির বিজ্ঞাপন দিচ্ছেন। সম্পূর্ণ বিনামূল্যে আবেদন করুন।
                                    </div>
                                    <div className="form-find mt-40 wow animate__animated animate__fadeInUp">
                                        <form className="d-flex flex-column flex-md-row" onSubmit={handleSearch}>
                                            <input type="text" className="form-input input-keysearch mb-10 mb-md-0 mr-md-10" placeholder="চাকরির ধরন লিখুন..." value={searchText} onChange={e => setSearchText(e.target.value)} />
                                            <select className="form-input mb-10 mb-md-0 mr-md-10 select-active" style={{ minWidth: '160px', padding: '12px' }} value={searchLocation} onChange={e => setSearchLocation(e.target.value)}>
                                                <option>সব জেলা</option>
                                                <option>ঢাকা</option>
                                                <option>চট্টগ্রাম</option>
                                                <option>সিলেট</option>
                                                <option>রাজশাহী</option>
                                                <option>খুলনা</option>
                                                <option>বরিশাল</option>
                                                <option>রংপুর</option>
                                                <option>ময়মনসিংহ</option>
                                            </select>
                                            <button type="submit" className="btn btn-default btn-find w-100 w-md-auto">এখনই খুঁজুন</button>
                                        </form>
                                    </div>
                                    <div className="list-tags-banner mt-30 wow animate__animated animate__fadeInUp">
                                        <strong>জনপ্রিয় অনুসন্ধান:</strong>&nbsp;
                                        <Link to="/jobs">ডেভেলপার</Link>,{' '}
                                        <Link to="/jobs">ডিজাইনার</Link>,{' '}
                                        <Link to="/jobs">মার্কেটিং</Link>,{' '}
                                        <Link to="/jobs">অ্যাকাউন্ট্যান্ট</Link>,{' '}
                                        <Link to="/jobs">শিক্ষক</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-5 d-none d-lg-block">
                                <div className="banner-imgs">
                                    <img alt="চাকরিরবাজার" src="/assets/imgs/page/homepage3/banner-main.png" className="img-responsive shape-1" />
                                    <span className="banner-sm1"><img alt="চাকরিরবাজার" src="/assets/imgs/page/homepage3/banner-sm1.png" className="img-responsive shape-3" /></span>
                                    <span className="banner-sm2"><img alt="চাকরিরবাজার" src="/assets/imgs/page/homepage3/banner-sm2.png" className="img-responsive shape-2" /></span>
                                    <span className="banner-sm3"><img alt="চাকরিরবাজার" src="/assets/imgs/page/homepage3/banner-sm3.png" className="img-responsive shape-2" /></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Row - Animated Count Up */}
            <section className="section-box mt-20">
                <div className="container">
                    <div className="row" style={{ background: 'linear-gradient(135deg,#3c65f5,#05c3ff)', borderRadius: '16px', padding: '30px 20px' }}>
                        <div className="col-md-3 col-6">
                            <CountUpNumber end={1021} label="সক্রিয় চাকরি" duration={2500} />
                        </div>
                        <div className="col-md-3 col-6">
                            <CountUpNumber end={457} label="নিবন্ধিত কোম্পানি" duration={2500} />
                        </div>
                        <div className="col-md-3 col-6">
                            <CountUpNumber end={15000} label="সফল প্রার্থী" duration={3000} />
                        </div>
                        <div className="col-md-3 col-6">
                            <CountUpNumber end={21738} label="প্রতিদিনের আবেদন" duration={3000} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="section-box mt-70">
                <div className="container">
                    <div className="row align-items-end mb-50">
                        <div className="col-lg-7">
                            <h2 className="section-title mb-10 wow animate__animated animate__fadeInUp" style={{ wordBreak: 'break-word', lineHeight: '1.5' }}>ক্যাটাগরি অনুযায়ী খুঁজুন</h2>
                            <p className="color-black-5 wow animate__animated animate__fadeInUp">আপনার পছন্দের পেশায় হাজারো চাকরির সুযোগ অপেক্ষা করছে।</p>
                        </div>
                        <div className="col-lg-5 text-lg-end wow animate__animated animate__fadeInUp">
                            <Link to="/jobs" className="btn btn-border icon-chevron-right">সব দেখুন</Link>
                        </div>
                    </div>
                    <div className="row mt-20">
                        {CATEGORIES.map((cat, idx) => (
                            <div className="col-lg-3 col-md-4 col-sm-6 col-6 mb-30" key={idx}>
                                <Link to="/jobs" style={{ textDecoration: 'none' }}>
                                    <div className="card-grid hover-up" style={{ cursor: 'pointer', borderRadius: '12px', padding: '24px', textAlign: 'center', border: '1px solid #e8e8e8', transition: 'all 0.3s' }}>
                                        <figure style={{ marginBottom: '12px' }}>
                                            <img alt={cat.name} src={cat.icon} style={{ width: '52px', height: '52px' }} />
                                        </figure>
                                        <h5 className="card-heading" style={{ fontSize: '14px', marginBottom: '6px' }}>{cat.name}</h5>
                                        <p className="text-stroke-40" style={{ fontSize: '12px', color: '#888' }}>{cat.count} টি পদ খালি</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                        <div className="col-lg-3 col-md-4 col-sm-6 col-6 mb-30">
                            <div className="card-grid hover-up" style={{ borderRadius: '12px', padding: '24px', textAlign: 'center', background: 'linear-gradient(135deg,#3c65f5,#05c3ff)', color: '#fff' }}>
                                <div className="mt-10">
                                    <h3 style={{ color: '#fff', fontSize: '28px', fontWeight: 700 }}>+৫০</h3>
                                </div>
                                <p style={{ color: 'rgba(255,255,255,0.9)', margin: '8px 0' }}>আরও ক্যাটাগরি</p>
                                <Link to="/jobs" className="btn btn-default" style={{ marginTop: '10px', background: '#fff', color: '#3c65f5' }}>
                                    সব দেখুন
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recent Jobs Section */}
            <section className="section-box mt-50">
                <div className="container">
                    <div className="row align-items-end mb-40">
                        <div className="col-lg-7">
                            <h2 className="section-title mb-10">সাম্প্রতিক চাকরির তালিকা</h2>
                            <p className="color-black-5">প্রতিদিন নতুন চাকরির বিজ্ঞাপন যোগ হচ্ছে।</p>
                        </div>
                        <div className="col-lg-5 text-lg-end">
                            <Link to="/jobs" className="btn btn-border icon-chevron-right">সব চাকরি দেখুন</Link>
                        </div>
                    </div>
                    {loading ? (
                        <div className="text-center py-50"><p>লোড হচ্ছে...</p></div>
                    ) : (
                        <div className="row">
                            {jobs
                                .filter(job => {
                                    const matchText = !searchText ||
                                        job.title.toLowerCase().includes(searchText.toLowerCase()) ||
                                        (job.employer_details?.company_name || '').toLowerCase().includes(searchText.toLowerCase());
                                    const matchLocation = searchLocation === 'সব জেলা' || job.location === searchLocation;
                                    return matchText && matchLocation;
                                })
                                .slice(0, 6)
                                .map(job => (
                                    <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12 col-12 mb-30" key={job.id}>
                                        <div className="card-grid-2 hover-up" style={{ borderRadius: '12px', border: '1px solid #e8e8e8', padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                            <div>
                                                <div className="d-flex align-items-center mb-15">
                                                    <div style={{ width: '44px', height: '44px', borderRadius: '8px', background: '#f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '12px', fontWeight: 700, fontSize: '18px', color: '#3c65f5' }}>
                                                        {(job.employer_details?.company_name || 'J')[0]}
                                                    </div>
                                                    <div>
                                                        <p className="font-sm" style={{ color: '#888', marginBottom: '2px' }}>{job.employer_details?.company_name || 'কোম্পানি'}</p>
                                                        <span className="label-urgent" style={{ fontSize: '11px', background: '#e8f0ff', color: '#3c65f5', padding: '2px 8px', borderRadius: '4px' }}>পূর্ণকালীন</span>
                                                    </div>
                                                </div>
                                                <h5 className="mb-10" style={{ fontSize: '16px', fontWeight: 600 }}>
                                                    <Link to={`/job/${job.id}`} style={{ color: '#333', textDecoration: 'none' }}>{job.title}</Link>
                                                </h5>
                                                <p className="font-sm color-text-paragraph mb-15" style={{ fontSize: '13px', color: '#888', lineHeight: '1.6' }}>
                                                    {job.description?.substring(0, 90)}...
                                                </p>
                                            </div>
                                            <div>
                                                <div className="d-flex mb-15" style={{ gap: '12px', flexWrap: 'wrap' }}>
                                                    <span style={{ fontSize: '12px', color: '#555' }}>📍 {job.location}</span>
                                                    <span style={{ fontSize: '12px', color: '#3c65f5', fontWeight: 600 }}>💰 {job.salary}</span>
                                                </div>
                                                <Link to={`/job/${job.id}`} className="btn btn-apply-now w-100" style={{ textAlign: 'center', display: 'block' }}>বিস্তারিত দেখুন</Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    )}
                    <div className="text-center mt-20">
                        <Link to="/jobs" className="btn btn-default hover-up px-50">আরও চাকরি দেখুন</Link>
                    </div>
                </div>
            </section>

            {/* Reviews Section */}
            <section className="section-box mt-50">
                <div className="container">
                    <div className="text-center mb-50">
                        <h2 className="section-title">ব্যবহারকারীদের মতামত</h2>
                        <p className="color-black-5 mt-10">হাজারো চাকরিপ্রার্থী এবং নিয়োগকর্তা আমাদের ওপর আস্থা রেখেছেন</p>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="card-grid hover-up" style={{ padding: '30px', background: '#fff', borderRadius: '16px', border: '1px solid #e8e8e8' }}>
                                <div className="d-flex align-items-center mb-20">
                                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#3c65f5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginRight: '15px' }}>আ</div>
                                    <div>
                                        <h6 style={{ fontWeight: 600, margin: 0 }}>আরিফুল ইসলাম</h6>
                                        <span style={{ fontSize: '12px', color: '#888' }}>সফটওয়্যার ইঞ্জিনিয়ার</span>
                                    </div>
                                </div>
                                <p style={{ fontSize: '14px', color: '#555', fontStyle: 'italic' }}>"চাকরিরবাজার-এর মাধ্যমে আমি আমার স্বপ্নের কোম্পানিতে চাকরি পেয়েছি। এদের ইউজার ইন্টারফেস খুবই সহজ এবং দ্রুত।"</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="card-grid hover-up" style={{ padding: '30px', background: '#fff', borderRadius: '16px', border: '1px solid #e8e8e8' }}>
                                <div className="d-flex align-items-center mb-20">
                                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#05c3ff', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginRight: '15px' }}>সা</div>
                                    <div>
                                        <h6 style={{ fontWeight: 600, margin: 0 }}>সাদিয়া আফরিন</h6>
                                        <span style={{ fontSize: '12px', color: '#888' }}>মার্কেটিং এক্সিকিউটিভ</span>
                                    </div>
                                </div>
                                <p style={{ fontSize: '14px', color: '#555', fontStyle: 'italic' }}>"অল্প সময়ে অনেকগুলো ভালো অফার পেয়েছি। বিশেষ করে লোকেশন ভিত্তিক ফিল্টারটি আমার খুব কাজে লেগেছে।"</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="card-grid hover-up" style={{ padding: '30px', background: '#fff', borderRadius: '16px', border: '1px solid #e8e8e8' }}>
                                <div className="d-flex align-items-center mb-20">
                                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#ff4d4d', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginRight: '15px' }}>রা</div>
                                    <div>
                                        <h6 style={{ fontWeight: 600, margin: 0 }}>রাশেদ খান</h6>
                                        <span style={{ fontSize: '12px', color: '#888' }}>এইচআর ম্যানেজার</span>
                                    </div>
                                </div>
                                <p style={{ fontSize: '14px', color: '#555', fontStyle: 'italic' }}>"নিয়োগকর্তা হিসেবে আমি খুব সহজেই দক্ষ প্রার্থী খুঁজে পাই। সিলেকশন প্রসেসটি অনেক বেশি স্মার্ট।"</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-box mt-50">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-30">
                            <h2 className="section-title mb-20">সাধারণ কিছু জিজ্ঞাসা</h2>
                            <p className="color-black-5 mb-30">চাকরিরবাজার সম্পর্কে আরও বিস্তারিত জানুন</p>
                            <div className="accordion" id="faqAccordion">
                                {[
                                    { id: 'faq1', q: 'আমি কীভাবে আবেদন করব?', a: 'প্রথমে আপনাকে নিবন্ধন করতে হবে। এরপর আপনার পছন্দমতো চাকরি খুঁজে "বিস্তারিত দেখুন" বাটনে ক্লিক করে আবেদন করতে পারবেন।' },
                                    { id: 'faq2', q: 'এখানে কি ফ্রি আবেদন করা যায়?', a: 'হ্যাঁ, চাকরিপ্রার্থীদের জন্য সব ধরনের আবেদন প্রক্রিয়া সম্পূর্ণ বিনামূল্যে।' },
                                    { id: 'faq3', q: 'নিয়োগকর্তারা কীভাবে অ্যাকাউন্ট খুলবেন?', a: 'নিবন্ধন পেজে গিয়ে "নিয়োগকর্তা" হিসেবে সিলেক্ট করে আপনার কোম্পানির তথ্য দিয়ে সহজেই অ্যাকাউন্ট খুলতে পারেন।' }
                                ].map((item, index) => (
                                    <div className="accordion-item mb-15" key={item.id} style={{ borderRadius: '12px', border: '1px solid #e8e8e8', overflow: 'hidden' }}>
                                        <h2 className="accordion-header">
                                            <button
                                                className={`accordion-button ${activeFaq === item.id ? '' : 'collapsed'}`}
                                                type="button"
                                                onClick={() => setActiveFaq(activeFaq === item.id ? null : item.id)}
                                                style={{ padding: '20px', fontWeight: 600, fontSize: '15px', background: activeFaq === item.id ? '#f0f4ff' : '#fff', color: activeFaq === item.id ? '#3c65f5' : '#333' }}
                                            >
                                                {item.q}
                                            </button>
                                        </h2>
                                        <div className={`accordion-collapse collapse ${activeFaq === item.id ? 'show' : ''}`}>
                                            <div className="accordion-body" style={{ padding: '20px', color: '#666', fontSize: '14px', borderTop: '1px solid #e8e8e8' }}>
                                                {item.a}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="col-lg-6 text-center">
                            <img src="/assets/imgs/theme/designer.svg" alt="একই সাথে কাজ" style={{ maxWidth: '80%', height: 'auto' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section-box mt-80" style={{ background: '#f8f9ff', padding: '60px 0' }}>
                <div className="container">
                    <div className="text-center mb-50">
                        <h2 className="section-title">কীভাবে কাজ করে?</h2>
                        <p className="color-black-5 mt-10">মাত্র তিনটি সহজ ধাপে আপনার পছন্দের চাকরি পান</p>
                    </div>
                    <div className="row">
                        <div className="col-md-4 text-center mb-30">
                            <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#3c65f5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '28px' }}>①</div>
                            <h5 style={{ fontWeight: 600 }}>নিবন্ধন করুন</h5>
                            <p className="color-black-5 mt-10" style={{ fontSize: '14px' }}>বিনামূল্যে একাউন্ট তৈরি করুন এবং আপনার প্রোফাইল পূরণ করুন।</p>
                        </div>
                        <div className="col-md-4 text-center mb-30">
                            <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#3c65f5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '28px' }}>②</div>
                            <h5 style={{ fontWeight: 600 }}>সিভি আপলোড করুন</h5>
                            <p className="color-black-5 mt-10" style={{ fontSize: '14px' }}>আপনার সিভি এবং প্রয়োজনীয় তথ্য আপলোড করুন।</p>
                        </div>
                        <div className="col-md-4 text-center mb-30">
                            <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#3c65f5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '28px' }}>③</div>
                            <h5 style={{ fontWeight: 600 }}>আবেদন করুন</h5>
                            <p className="color-black-5 mt-10" style={{ fontSize: '14px' }}>পছন্দের চাকরিতে এক ক্লিকেই আবেদন করুন এবং ফলাফলের অপেক্ষায় থাকুন।</p>
                        </div>
                    </div>
                    <div className="text-center mt-30">
                        <Link to="/register" className="btn btn-default hover-up px-50 mr-20">এখনই শুরু করুন</Link>
                        <Link to="/post-job" className="btn btn-border hover-up px-50">চাকরি পোস্ট করুন</Link>
                    </div>
                </div>
            </section>

            {/* Contact Box */}
            <section id="contact-section" className="section-box mt-50 mb-50">
                <div className="container">
                    <div className="box-newsletter text-center" style={{ background: 'linear-gradient(135deg, #05c3ff, #3c65f5)', borderRadius: '16px', padding: '50px 30px', color: '#fff' }}>
                        <h2 className="mb-20 wow animate__animated animate__fadeInUp" style={{ color: '#fff' }}>যোগাযোগ করুন</h2>
                        <p className="color-white mb-40 wow animate__animated animate__fadeInUp">যে কোনো প্রয়োজনে আমাদের সাথে সরাসরি যোগাযোগ করুন অথবা ইমেইল পাঠান।</p>
                        <div className="row justify-content-center">
                            <div className="col-lg-4 col-md-6 mb-20">
                                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '8px' }}>
                                    <h4 className="color-white mb-10" style={{ fontSize: '20px' }}>📞 ফোন নম্বর</h4>
                                    <p className="font-lg color-white">+880 1700 000000</p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 mb-20">
                                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '8px' }}>
                                    <h4 className="color-white mb-10" style={{ fontSize: '20px' }}>✉️ ইমেইল ঠিকানা</h4>
                                    <p className="font-lg color-white">support@chakrirbajar.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
