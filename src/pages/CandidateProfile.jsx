import React, { useState, useEffect } from 'react';
import api from '../api';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const CandidateProfile = () => {
    const [profile, setProfile] = useState(null);
    const [applications, setApplications] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [bio, setBio] = useState('');
    const [skills, setSkills] = useState('');
    const [education, setEducation] = useState([{ institution: '', degree: '', year: '' }]);
    const [experience, setExperience] = useState([{ company: '', role: '', duration: '' }]);
    const [resume, setResume] = useState(null);
    const [nidCard, setNidCard] = useState(null);
    const [profilePicture, setProfilePicture] = useState(null);
    const [message, setMessage] = useState('');
    const [activeTab, setActiveTab] = useState('overview');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
        window.location.reload();
    };

    const fetchNotifications = () => {
        api.get('notifications/').then(res => {
            setNotifications(res.data);
        });
    };

    useEffect(() => {
        // Fetch Profile
        api.get('candidate-profile/').then(res => {
            if (res.data.length > 0) {
                const p = res.data[0];
                setProfile(p);
                setBio(p.bio || '');
                setSkills(p.skills || '');
                if (p.education && Array.isArray(p.education) && p.education.length > 0) {
                    setEducation(p.education);
                }
                if (p.experience && Array.isArray(p.experience) && p.experience.length > 0) {
                    setExperience(p.experience);
                }
            }
        });

        // Fetch My Applications
        api.get('applications/').then(res => {
            setApplications(res.data);
        });

        // Fetch Notifications
        fetchNotifications();
    }, []);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('bio', bio);
        formData.append('skills', skills);
        formData.append('education', JSON.stringify(education));
        formData.append('experience', JSON.stringify(experience));
        if (resume) formData.append('resume', resume);
        if (nidCard) formData.append('nid_card', nidCard);
        if (profilePicture) formData.append('profile_picture', profilePicture);

        try {
            if (profile) {
                await api.patch(`candidate-profile/${profile.id}/`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('candidate-profile/', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            setMessage('প্রোফাইল সফলভাবে আপডেট হয়েছে!');
            // Refresh profile
            const res = await api.get('candidate-profile/');
            if (res.data.length > 0) setProfile(res.data[0]);
        } catch (err) {
            setMessage('আপডেট করা সম্ভব হয়নি। সকল তথ্য সঠিকভাবে প্রদান করুন।');
        }
    };

    const addEducation = () => setEducation([...education, { institution: '', degree: '', year: '' }]);
    const handleEducationChange = (index, field, value) => {
        const newEdu = [...education];
        newEdu[index][field] = value;
        setEducation(newEdu);
    };

    const addExperience = () => setExperience([...experience, { company: '', role: '', duration: '' }]);
    const handleExperienceChange = (index, field, value) => {
        const newExp = [...experience];
        newExp[index][field] = value;
        setExperience(newExp);
    };
    const removeExperience = (index) => setExperience(experience.filter((_, i) => i !== index));

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const closeSidebar = () => setIsSidebarOpen(false);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        closeSidebar();
    };

    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '90px' }}>
            {/* Mobile Sidebar Toggle */}
            <div className="d-lg-none mb-20">
                <button className="btn btn-default btn-shadow w-100 d-flex align-items-center justify-content-center" onClick={toggleSidebar}>
                    <i className="mr-10">☰</i> ড্যাশবোর্ড মেনু
                </button>
            </div>

            <div className="dashboard-wrapper">
                {/* Backdrop overlay for mobile */}
                {isSidebarOpen && <div className="dashboard-sidebar-overlay" onClick={closeSidebar}></div>}

                {/* Sidebar */}
                <div className={`dashboard-sidebar ${isSidebarOpen ? 'show' : ''}`}>
                    <div className="d-lg-none p-3 text-end">
                        <button className="btn-close-custom" onClick={closeSidebar}>×</button>
                    </div>
                    
                    <div className="text-center mb-20" style={{ padding: '0 20px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                        {profile?.profile_picture ? (
                            <img src={profile.profile_picture} alt="Profile" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 10px', display: 'block', border: '2px solid #3c65f5' }} />
                        ) : (
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#f2f4fa', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', border: '2px solid #ddd' }}>
                                <span style={{ fontSize: '30px' }}>👤</span>
                            </div>
                        )}
                        <h6 className="mb-0">{localStorage.getItem('username') || 'আবেদনকারী'}</h6>
                    </div>

                    <div className={`dashboard-sidebar-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => handleTabChange('overview')}>
                        <i>📊</i> সারসংক্ষেপ
                    </div>
                    <div className={`dashboard-sidebar-item ${activeTab === 'edit' ? 'active' : ''}`} onClick={() => handleTabChange('edit')}>
                        <i>👤</i> প্রোফাইল আপডেট
                    </div>
                    <div className={`dashboard-sidebar-item ${activeTab === 'applications' ? 'active' : ''}`} onClick={() => handleTabChange('applications')}>
                        <i>📜</i> আমার আবেদনসমূহ
                    </div>
                    <div className={`dashboard-sidebar-item ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => handleTabChange('notifications')}>
                        <i>🔔</i> বিজ্ঞপ্তি 
                        {notifications.filter(n => !n.is_read).length > 0 && (
                            <span className="badge bg-danger ml-5" style={{ borderRadius: '50%', fontSize: '10px', padding: '2px 5px' }}>
                                {notifications.filter(n => !n.is_read).length}
                            </span>
                        )}
                    </div>
                    <div className="dashboard-sidebar-item text-danger mt-30" onClick={handleLogout} style={{ borderTop: '1px solid #eee', paddingTop: '20px' }}>
                        <i>🚪</i> লগআউট
                    </div>
                </div>

                {/* Content Area */}
                <div className="dashboard-content">
                    {message && <div className="alert alert-info text-center mb-30">{message}</div>}

                    {activeTab === 'overview' && (
                        <div>
                            <h3 className="mb-30">আপনার সারসংক্ষেপ</h3>
                            <div className="row">
                                <div className="col-lg-6 col-md-6 mb-30">
                                    <div className="card-style-1 shadow-sm text-center">
                                        <h2 className="color-brand-2 mb-10">{applications.length}</h2>
                                        <p className="font-md color-text-paragraph-2">মোট আবেদনকৃত চাকরি</p>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 mb-30">
                                    <div className="card-style-1 shadow-sm text-center">
                                        <h2 className="color-brand-2 mb-10">{applications.filter(a => a.status === 'Shortlisted').length}</h2>
                                        <p className="font-md color-text-paragraph-2">শর্টলিস্টেড হয়েছেন</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card-style-1 shadow-sm">
                                <h5>প্রোফাইল অগ্রগতি</h5>
                                <div className="mt-20">
                                    <div className="d-flex align-items-center justify-content-between mb-10">
                                        <span className="font-sm color-text-paragraph-2">সিভি ও তথ্য সম্পন্ন</span>
                                        <span className="font-sm font-bold color-brand-2">{((profile?.resume || resume) && bio && skills) ? '১০০%' : '৬০%'}</span>
                                    </div>
                                    <div className="progress" style={{ height: '8px', background: '#eee', borderRadius: '4px' }}>
                                        <div className="progress-bar" style={{ width: ((profile?.resume || resume) && bio && skills) ? '100%' : '60%', background: '#3c65f5', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                            </div>

                            {profile && (
                                <div className="card-style-1 shadow-sm mt-30">
                                    <h5 className="mb-20">প্রোফাইল সারসংক্ষেপ</h5>
                                    <div className="mb-20">
                                        <div className="font-xs text-muted mb-5">নিজের সম্পর্কে (Bio)</div>
                                        <p className="font-sm" style={{ whiteSpace: 'pre-line' }}>{profile.bio || 'বিবরণ নেই'}</p>
                                    </div>
                                    <div className="mb-20">
                                        <div className="font-xs text-muted mb-5">দক্ষতা সমূহ</div>
                                        <div className="d-flex flex-wrap gap-2">
                                            {profile.skills ? profile.skills.split(',').map((s, i) => (
                                                <span key={i} className="badge bg-light text-dark border px-2 py-1" style={{ fontSize: '11px' }}>{s.trim()}</span>
                                            )) : <span className="text-muted font-sm">নেই</span>}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-xs text-muted mb-10">কর্মঅভিজ্ঞতা</div>
                                        {profile.experience && Array.isArray(profile.experience) && profile.experience.length > 0 ? (
                                            profile.experience.map((exp, i) => (
                                                <div key={i} className="mb-10 pb-10 border-bottom">
                                                    <div className="font-sm font-bold" style={{ color: '#3c65f5' }}>{exp.role}</div>
                                                    <div className="font-xs text-muted">{exp.company} | {exp.duration}</div>
                                                </div>
                                            ))
                                        ) : <div className="text-muted font-sm">অভিজ্ঞতা যোগ করা হয়নি</div>}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'edit' && (
                        <div>
                            <h3 className="mb-30">প্রোফাইল আপডেট করুন</h3>
                            <div className="card-style-1 shadow-sm">
                                <form onSubmit={handleUpdateProfile}>
                                    <div className="form-group mb-4">
                                        <label className="form-label">নিজের সম্পর্কে (Bio)</label>
                                        <textarea className="form-control" rows="4" value={bio} onChange={e => setBio(e.target.value)} placeholder="আপনার অভিজ্ঞতা ও ক্যারিয়ার লক্ষ্য সম্পর্কে লিখুন..." required />
                                    </div>

                                    <div className="form-group mb-4">
                                        <label className="form-label">দক্ষতা সমূহ (কমা দিয়ে আলাদা করুন)</label>
                                        <input className="form-control" type="text" value={skills} onChange={e => setSkills(e.target.value)} placeholder="e.g. React, Python, Graphics Design" required />
                                    </div>

                                    <div className="mb-4">
                                        <h6 className="mb-20">শিক্ষাগত যোগ্যতা</h6>
                                        {education.map((edu, idx) => (
                                            <div key={idx} className="row mb-15 pb-15 border-bottom">
                                                <div className="col-md-5 mb-2">
                                                    <input className="form-control" placeholder="শিক্ষা প্রতিষ্ঠান" value={edu.institution} onChange={e => handleEducationChange(idx, 'institution', e.target.value)} />
                                                </div>
                                                <div className="col-md-4 mb-2">
                                                    <input className="form-control" placeholder="ডিগ্রি" value={edu.degree} onChange={e => handleEducationChange(idx, 'degree', e.target.value)} />
                                                </div>
                                                <div className="col-md-3 mb-2">
                                                    <input className="form-control" placeholder="সাল" value={edu.year} onChange={e => handleEducationChange(idx, 'year', e.target.value)} />
                                                </div>
                                            </div>
                                        ))}
                                        <button type="button" className="btn btn-sm btn-border mt-10" onClick={addEducation}>+ আরও যোগ করুন</button>
                                    </div>

                                    <div className="mb-4">
                                        <h6 className="mb-20">কর্মঅভিজ্ঞতা</h6>
                                        {experience.map((exp, idx) => (
                                            <div key={idx} className="row mb-15 pb-15 border-bottom align-items-center">
                                                <div className="col-md-4 mb-2">
                                                    <input className="form-control" placeholder="কোম্পানির নাম" value={exp.company} onChange={e => handleExperienceChange(idx, 'company', e.target.value)} />
                                                </div>
                                                <div className="col-md-4 mb-2">
                                                    <input className="form-control" placeholder="পদবী / ভূমিকা" value={exp.role} onChange={e => handleExperienceChange(idx, 'role', e.target.value)} />
                                                </div>
                                                <div className="col-md-3 mb-2">
                                                    <input className="form-control" placeholder="সময়কাল (যেমন: ২০২০-২০২৩)" value={exp.duration} onChange={e => handleExperienceChange(idx, 'duration', e.target.value)} />
                                                </div>
                                                <div className="col-md-1 mb-2 text-end">
                                                    {experience.length > 1 && (
                                                        <button type="button" className="btn btn-sm" style={{ color: 'red', fontSize: '18px', padding: 0 }} onClick={() => removeExperience(idx)}>✕</button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                        <button type="button" className="btn btn-sm btn-border mt-10" onClick={addExperience}>+ অভিজ্ঞতা যোগ করুন</button>
                                    </div>

                                    <div className="row mb-4">
                                        <div className="col-md-12 mb-3">
                                            <label className="form-label">প্রোফাইল ছবি (Profile Picture)</label>
                                            <input className="form-control" type="file" accept="image/*" onChange={e => setProfilePicture(e.target.files[0])} />
                                            {profile?.profile_picture && <p className="font-xs text-success mt-1">✅ একটি ছবি আপলোড করা আছে</p>}
                                        </div>
                                    </div>

                                    <div className="row mb-4">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">আপনার সিভি (CV - PDF/Image)</label>
                                            <input className="form-control" type="file" onChange={e => setResume(e.target.files[0])} />
                                            {profile?.resume && <p className="font-xs text-success mt-1">✅ একটি সিভি আপলোড করা আছে</p>}
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">এনআইডি কার্ড (NID Scan)</label>
                                            <input className="form-control" type="file" onChange={e => setNidCard(e.target.files[0])} />
                                            {profile?.nid_card && <p className="font-xs text-success mt-1">✅ এনআইডি আপলোড করা আছে</p>}
                                        </div>
                                    </div>

                                    <button className="btn btn-default btn-shadow" type="submit">প্রোফাইল সংরক্ষণ করুন</button>
                                </form>
                            </div>
                        </div>
                    )}

                    {activeTab === 'applications' && (
                        <div>
                            <h3 className="mb-30">আপনার চাকরির আবেদনসমূহ</h3>
                            <div className="card-style-1 p-0 shadow-sm table-responsive">
                                <table className="table table-hover mb-0" style={{ minWidth: '700px' }}>
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3">চাকরি</th>
                                            <th>তারিখ</th>
                                            <th>অবস্থা</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applications.length === 0 && <tr><td colSpan="3" className="text-center py-4">আপনি এখনো কোনো চাকরিতে আবেদন করেননি।</td></tr>}
                                        {applications.map(app => (
                                            <tr key={app.id}>
                                                <td className="px-4"><strong>{app.job_title}</strong></td>
                                                <td>{new Date(app.applied_at).toLocaleDateString()}</td>
                                                <td>
                                                    <span className={app.status === 'Shortlisted' ? 'badge-soft-success' : 'badge-soft-warning'}>
                                                        {app.status === 'Shortlisted' ? 'শর্টলিস্টেড' : 'বিবেচনাধীন'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div>
                            <div className="d-flex justify-content-between align-items-center mb-30">
                                <h3 className="mb-0">আপনার বিজ্ঞপ্তি সমূহ</h3>
                                <button className="btn btn-sm btn-border" onClick={fetchNotifications}>
                                    <i>🔄</i> রিফ্রেশ
                                </button>
                            </div>
                            
                            {notifications.length === 0 && (
                                <div className="card-style-1 shadow-sm text-center py-5">
                                    <p className="text-muted">আপনার কোনো বিজ্ঞপ্তি নেই।</p>
                                </div>
                            )}

                            {notifications.map(n => (
                                <div 
                                    key={n.id} 
                                    className={`notification-item shadow-sm ${!n.is_read ? 'unread' : ''}`}
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => !n.is_read && api.post(`notifications/${n.id}/mark_read/`).then(() => fetchNotifications())}
                                >
                                    <div className="d-flex justify-content-between mb-10">
                                        <span className="font-xs color-text-paragraph-2">{new Date(n.created_at).toLocaleString()}</span>
                                        {!n.is_read && <span className="status-dot"></span>}
                                    </div>
                                    <p className="mb-0 font-sm">{n.message}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CandidateProfile;
