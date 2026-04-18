import React, { useState, useEffect } from 'react';
import api from '../api';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const EmployerDashboard = () => {
    const [profile, setProfile] = useState(null);
    const [companyName, setCompanyName] = useState('');
    const [description, setDescription] = useState('');
    const [companyLocation, setCompanyLocation] = useState('');
    const [website, setWebsite] = useState('');
    const [logoFile, setLogoFile] = useState(null);
    
    // New Job Form State
    const [title, setTitle] = useState('');
    const [jobDesc, setJobDesc] = useState('');
    const [location, setLocation] = useState('');
    const [salary, setSalary] = useState('');
    const [requirements, setRequirements] = useState('');
    const [category, setCategory] = useState('IT & Software');
    const [jobType, setJobType] = useState('Full-Time');

    const [myJobs, setMyJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState('');
    const [activeTab, setActiveTab] = useState('overview');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedApp, setSelectedApp] = useState(null); // For Candidate Detail Modal
    const [selectedAppIds, setSelectedAppIds] = useState([]);
    const [showMessageModal, setShowMessageModal] = useState(false);
    const [bulkMessage, setBulkMessage] = useState('');
    const [bulkMsgHeader, setBulkMsgHeader] = useState('');
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
        window.location.reload();
    };

    const fetchApplications = () => {
        api.get('applications/').then(res => {
            setApplications(res.data);
        });
    };

    const handleSelectRow = (appId) => {
        if (selectedAppIds.includes(appId)) {
            setSelectedAppIds(selectedAppIds.filter(id => id !== appId));
        } else {
            setSelectedAppIds([...selectedAppIds, appId]);
        }
    };

    const handleSelectAll = () => {
        if (selectedAppIds.length === applications.length) {
            setSelectedAppIds([]);
        } else {
            setSelectedAppIds(applications.map(app => app.id));
        }
    };

    const handleBulkShortlist = async () => {
        if (!window.confirm(`${selectedAppIds.length} জনকে শর্টলিস্ট করতে চান?`)) return;
        try {
            await api.post('applications/bulk_shortlist/', { application_ids: selectedAppIds });
            fetchApplications();
            setSelectedAppIds([]);
            setMessage('নির্বাচিত প্রার্থীদের সফলভাবে শর্টলিস্ট করা হয়েছে!');
        } catch (err) {
            setMessage(err.response?.data?.error || 'শর্টলিস্ট করা সম্ভব হয়নি।');
        }
    };

    const handleBulkMessage = async () => {
        if (!bulkMessage) return;
        try {
            await api.post('applications/bulk_message/', { 
                application_ids: selectedAppIds,
                message: bulkMessage 
            });
            fetchApplications();
            setMessage('মেসেজ সফলভাবে পাঠানো হয়েছে!');
            setShowMessageModal(false);
            setBulkMessage('');
            setSelectedAppIds([]);
        } catch (err) {
            setMessage(err.response?.data?.error || 'মেসেজ পাঠানো সম্ভব হয়নি।');
        }
    };

    useEffect(() => {
        // Fetch Profile
        api.get('employer-profile/').then(res => {
            if (res.data.length > 0) {
                const p = res.data[0];
                setProfile(p);
                setCompanyName(p.company_name || '');
                setDescription(p.description || '');
                setCompanyLocation(p.location || '');
                setWebsite(p.website || '');
            }
        });
        
        // Fetch My Jobs
        api.get('jobs/?mine=true').then(res => {
            setMyJobs(res.data);
        });

        // Fetch Applications
        fetchApplications();
    }, []);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('company_name', companyName);
            formData.append('description', description);
            formData.append('location', companyLocation);
            formData.append('website', website || '');
            if (logoFile) formData.append('logo', logoFile);

            const config = { headers: { 'Content-Type': 'multipart/form-data' } };
            if (profile) {
                const res = await api.patch(`employer-profile/${profile.id}/`, formData, config);
                setProfile(res.data);
            } else {
                const res = await api.post('employer-profile/', formData, config);
                setProfile(res.data);
            }
            setMessage('কোম্পানি প্রোফাইল আপডেট হয়েছে!');
        } catch (err) {
            setMessage('আপডেট করা সম্ভব হয়নি।');
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        if (!companyName || !description || !companyLocation) {
            setMessage('চাকরি পোস্ট করার আগে অবশ্যই আপনার কোম্পানির নাম, বিবরণ এবং অবস্থান প্রদান করতে হবে।');
            setActiveTab('profile');
            return;
        }
        try {
            const res = await api.post('jobs/', { 
                title, 
                description: jobDesc, 
                location, 
                salary_range: salary, 
                requirements, 
                category, 
                job_type: jobType 
            });
            setMessage('চাকরি সফলভাবে পোস্ট করা হয়েছে!');
            setMyJobs([res.data, ...myJobs]);
            setTitle(''); setJobDesc(''); setLocation(''); setSalary(''); setRequirements('');
            setActiveTab('jobs');
        } catch (err) {
            setMessage(err.response?.data?.error || 'চাকরি পোস্ট করা সম্ভব হয়নি। সম্ভবত প্রোফাইল অসম্পূর্ণ।');
        }
    };

    const handleShortlist = async (appId) => {
        try {
            await api.patch(`applications/${appId}/`, { status: 'Shortlisted' });
            setApplications(applications.map(app => app.id === appId ? { ...app, status: 'Shortlisted' } : app));
            setMessage('আবেদনকারীকে শর্টলিস্ট করা হয়েছে!');
            if (selectedApp && selectedApp.id === appId) {
                setSelectedApp({ ...selectedApp, status: 'Shortlisted' });
            }
        } catch (err) {
            setMessage('শর্টলিস্ট করা সম্ভব হয়নি।');
        }
    };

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

            <div className="dashboard-wrapper" style={{ position: 'relative' }}>
                {/* Backdrop overlay for mobile */}
                {isSidebarOpen && <div className="dashboard-sidebar-overlay" onClick={closeSidebar}></div>}

                {/* Sidebar */}
                <div className={`dashboard-sidebar ${isSidebarOpen ? 'show' : ''}`}>
                    <div className="d-lg-none p-3 text-end">
                        <button className="btn-close-custom" onClick={closeSidebar}>×</button>
                    </div>
                    <div className={`dashboard-sidebar-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => handleTabChange('overview')}>
                        <i>📊</i> সারসংক্ষেপ
                    </div>
                    <div className={`dashboard-sidebar-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => handleTabChange('profile')}>
                        <i>🏢</i> কোম্পানি প্রোফাইল
                    </div>
                    <div className={`dashboard-sidebar-item ${activeTab === 'post' ? 'active' : ''}`} onClick={() => handleTabChange('post')}>
                        <i>➕</i> নতুন চাকরি পোস্ট
                    </div>
                    <div className={`dashboard-sidebar-item ${activeTab === 'jobs' ? 'active' : ''}`} onClick={() => handleTabChange('jobs')}>
                        <i>📋</i> আমার চাকরিগুলো
                    </div>
                    <div className={`dashboard-sidebar-item ${activeTab === 'applicants' ? 'active' : ''}`} onClick={() => handleTabChange('applicants')}>
                        <i>👥</i> আবেদনকারী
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
                            <div className="d-flex justify-content-between align-items-center mb-30">
                                <h3 className="mb-0">আপনার ড্যাশবোর্ড সারসংক্ষেপ</h3>
                                <button className="btn btn-sm btn-border" onClick={fetchApplications}>
                                    <i>🔄</i> রিফ্রেশ
                                </button>
                            </div>
                            <div className="row">
                                <div className="col-lg-4 col-md-6 mb-30">
                                    <div className="card-style-1 shadow-sm text-center">
                                        <h2 className="color-brand-2 mb-10">{myJobs.length}</h2>
                                        <p className="font-md color-text-paragraph-2">মোট চাকরি পোস্টকৃত</p>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 mb-30">
                                    <div className="card-style-1 shadow-sm text-center">
                                        <h2 className="color-brand-2 mb-10">{applications.length}</h2>
                                        <p className="font-md color-text-paragraph-2">মোট আবেদন জমা পড়েছে</p>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6 mb-30">
                                    <div className="card-style-1 shadow-sm text-center">
                                        <h2 className="color-brand-2 mb-10">{applications.filter(a => a.status === 'Shortlisted').length}</h2>
                                        <p className="font-md color-text-paragraph-2">শর্টলিস্ট করা হয়েছে</p>
                                    </div>
                                </div>
                            </div>
                            
                            {profile && (
                                <div className="card-style-1 shadow-sm mt-30">
                                    <h5 className="mb-20">আপনার কোম্পানির তথ্য</h5>
                                    <div className="row">
                                        <div className="col-md-4 mb-3">
                                            <div className="font-xs text-muted">কোম্পানির নাম</div>
                                            <div className="font-md font-bold">{profile.company_name}</div>
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <div className="font-xs text-muted">অবস্থান</div>
                                            <div className="font-md font-bold">{profile.location}</div>
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <div className="font-xs text-muted">ওয়েবসাইট</div>
                                            <div className="font-md font-bold">
                                                {profile.website ? (
                                                    <a href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`} target="_blank" rel="noreferrer" style={{ color: '#3c65f5' }}>{profile.website} ↗</a>
                                                ) : <span className="text-muted">নেই</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'profile' && (
                        <div>
                            <h3 className="mb-30">কোম্পানি প্রোফাইল আপডেট</h3>
                            <div className="card-style-1 shadow-sm">
                                <form onSubmit={handleUpdateProfile}>
                                    <div className="row">
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">কোম্পানির নাম <span className="text-danger">*</span></label>
                                            <input className="form-control" type="text" value={companyName} onChange={e => setCompanyName(e.target.value)} required />
                                        </div>
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">সদরদপ্তর / অবস্থান <span className="text-danger">*</span></label>
                                            <input className="form-control" type="text" value={companyLocation} onChange={e => setCompanyLocation(e.target.value)} required />
                                        </div>
                                        <div className="col-md-12 form-group mb-3 d-flex align-items-center">
                                            {profile?.logo && (
                                                <img src={profile.logo} alt="Company Logo" style={{ width: '80px', height: '80px', borderRadius: '8px', marginRight: '20px', objectFit: 'cover', border: '1px solid #ddd' }} />
                                            )}
                                            <div className="flex-grow-1">
                                                <label className="form-label">কোম্পানির লোগো (Logo)</label>
                                                <input className="form-control" type="file" accept="image/*" onChange={e => setLogoFile(e.target.files[0])} />
                                            </div>
                                        </div>
                                        <div className="col-md-12 form-group mb-3">
                                            <label className="form-label">ওয়েবসাইট (Website URL)</label>
                                            <input className="form-control" type="url" value={website} onChange={e => setWebsite(e.target.value)} placeholder="https://www.example.com" />
                                        </div>
                                    </div>
                                    <div className="form-group mb-4">
                                        <label className="form-label">বিস্তারিত বিবরণ <span className="text-danger">*</span></label>
                                        <textarea className="form-control" rows="6" value={description} onChange={e => setDescription(e.target.value)} required />
                                    </div>
                                    <button className="btn btn-default btn-shadow" type="submit">প্রোফাইল আপডেট করুন</button>
                                </form>
                            </div>
                        </div>
                    )}

                    {activeTab === 'post' && (
                        <div>
                            <h3 className="mb-30">নতুন একটি পদের অফার দিন</h3>
                            <div className="card-style-1 shadow-sm">
                                <form onSubmit={handlePostJob}>
                                    <div className="row">
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">চাকরির শিরোনাম</label>
                                            <input className="form-control" type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Senior Backend Developer" required />
                                        </div>
                                        <div className="col-md-3 form-group mb-3">
                                            <label className="form-label">ক্যাটেগরি</label>
                                            <select className="form-control" value={category} onChange={e => setCategory(e.target.value)}>
                                                <option>IT ও সফটওয়্যার</option>
                                                <option>মার্কেটিং ও সেলস</option>
                                                <option>ডিজাইন ও ক্রিয়েটিভ</option>
                                                <option>কাস্টমার সার্ভিস</option>
                                                <option>অ্যাকাউন্টিং ও ফিন্যান্স</option>
                                                <option>শিক্ষা ও প্রশিক্ষণ</option>
                                                <option>এইচআর ও অ্যাডমিন</option>
                                                <option>ইঞ্জিনিয়ারিং ও আর্কিটেকচার</option>
                                                <option>অন্যান্য</option>
                                            </select>
                                        </div>
                                        <div className="col-md-3 form-group mb-3">
                                            <label className="form-label">চাকরির ধরণ</label>
                                            <select className="form-control" value={jobType} onChange={e => setJobType(e.target.value)}>
                                                <option>Full-Time</option>
                                                <option>Part-Time</option>
                                                <option>Remote</option>
                                                <option>Internship</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-group mb-3">
                                        <label className="form-label">মূল বিবরণ</label>
                                        <textarea className="form-control" rows="4" value={jobDesc} onChange={e => setJobDesc(e.target.value)} required />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">অবস্থান / কাজের জায়গা</label>
                                            <input className="form-control" type="text" value={location} onChange={e => setLocation(e.target.value)} required />
                                        </div>
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">বেতন (মাসে)</label>
                                            <input className="form-control" type="text" value={salary} onChange={e => setSalary(e.target.value)} placeholder="e.g. 25,000 - 35,000 BDT" />
                                        </div>
                                    </div>
                                    <div className="form-group mb-4">
                                        <label className="form-label">কি কি যোগ্যতা প্রয়োজন?</label>
                                        <textarea className="form-control" rows="3" value={requirements} onChange={e => setRequirements(e.target.value)} required />
                                    </div>
                                    <button className="btn btn-default btn-shadow" type="submit">চাকরি পাবলিশ করুন</button>
                                </form>
                            </div>
                        </div>
                    )}

                    {activeTab === 'jobs' && (
                        <div>
                            <h3 className="mb-30">আপনার পোস্টকৃত চাকরিগুলো</h3>
                            <div className="card-style-1 p-0 shadow-sm table-responsive">
                                <table className="table table-hover mb-0" style={{ minWidth: '600px' }}>
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3">চাকরি</th>
                                            <th>ক্যাটেগরি</th>
                                            <th>তারিখ</th>
                                            <th>অবস্থা</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {myJobs.length === 0 && <tr><td colSpan="4" className="text-center py-4">আপনি এখনো কোনো কাজ পোস্ট করেননি।</td></tr>}
                                        {myJobs.map(job => (
                                            <tr key={job.id}>
                                                <td className="px-4"><strong>{job.title}</strong></td>
                                                <td>{job.category}</td>
                                                <td>{new Date(job.created_at).toLocaleDateString()}</td>
                                                <td><span className="badge-soft-success">Active</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'applicants' && (
                        <div>
                            <div className="d-flex justify-content-between align-items-center mb-30">
                                <h3>আবেদনকারীদের তালিকা</h3>
                                {selectedAppIds.length > 0 && (
                                    <div className="bulk-action-badge pulse">
                                        {selectedAppIds.length} জন নির্বাচিত
                                    </div>
                                )}
                            </div>
                            
                            <div className="card-style-1 p-0 shadow-sm table-responsive" style={{ position: 'relative' }}>
                                <table className="table table-hover mb-0" style={{ minWidth: '850px' }}>
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3" style={{ width: '40px' }}>
                                                <input 
                                                    type="checkbox" 
                                                    className="form-check-input"
                                                    checked={selectedAppIds.length === applications.length && applications.length > 0}
                                                    onChange={handleSelectAll}
                                                />
                                            </th>
                                            <th>চাকরি</th>
                                            <th>আবেদনকারী</th>
                                            <th>যোগ্যতা</th>
                                            <th>স্ট্যাটাস</th>
                                            <th className="text-end px-4">অ্যাকশন</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applications.length === 0 && <tr><td colSpan="6" className="text-center py-4">কোনো আবেদন এখনো জমা পড়েনি।</td></tr>}
                                        {applications.map(app => (
                                            <tr key={app.id} className={selectedAppIds.includes(app.id) ? 'table-selected-row' : ''}>
                                                <td className="px-4">
                                                    <input 
                                                        type="checkbox" 
                                                        className="form-check-input"
                                                        checked={selectedAppIds.includes(app.id)}
                                                        onChange={() => handleSelectRow(app.id)}
                                                    />
                                                </td>
                                                <td><strong>{app.job_title}</strong></td>
                                                <td>
                                                    <div style={{ fontWeight: 600, color: '#3c65f5', cursor: 'pointer' }} onClick={() => setSelectedApp(app)}>
                                                        {app.seeker_name}
                                                    </div>
                                                    <div className="font-xs text-muted">{app.seeker_mobile}</div>
                                                </td>
                                                <td>
                                                    <div className="font-xs"><strong>দক্ষতা:</strong> {app.seeker_skills}</div>
                                                </td>
                                                <td>
                                                    <span className={app.status === 'Shortlisted' ? 'badge-soft-success' : 'badge-soft-warning'}>
                                                        {app.status === 'Shortlisted' ? 'শর্টলিস্টেড' : 'বিবেচনাধীন'}
                                                    </span>
                                                </td>
                                                <td className="text-end px-4">
                                                    <div className="d-flex gap-2 justify-content-end">
                                                        {app.seeker_resume && (
                                                            <a href={app.seeker_resume} target="_blank" rel="noreferrer" className="btn btn-sm btn-border" style={{ padding: '4px 10px' }}>CV</a>
                                                        )}
                                                        {app.status !== 'Shortlisted' && (
                                                            <button onClick={() => handleShortlist(app.id)} className="btn btn-sm btn-default" style={{ padding: '4px 10px' }}>শর্টলিস্ট</button>
                                                        ) || (
                                                            <button className="btn btn-sm btn-light disabled" style={{ padding: '4px 10px' }}>শর্টলিস্টেড</button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Floating Bulk Action Bar */}
                            {selectedAppIds.length > 0 && (
                                <div className="bulk-action-bar shadow-lg">
                                    <div className="d-flex align-items-center justify-content-between w-100 container">
                                        <div className="selected-count d-none d-md-block">
                                            <strong>{selectedAppIds.length}</strong> জন আবেদনকারী নির্বাচিত
                                        </div>
                                        <div className="d-flex gap-3">
                                            <button className="btn btn-sm btn-light" onClick={() => setSelectedAppIds([])}>বাতিল</button>
                                            <button className="btn btn-sm btn-default" onClick={handleBulkShortlist}>শর্টলিস্ট করুন</button>
                                            <button className="btn btn-sm btn-brand-orange" onClick={() => { setShowMessageModal(true); setBulkMsgHeader(`${selectedAppIds.length} জনকে মেসেজ পাঠান`); }}>মেসেজ পাঠান</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Candidate Profile Modal */}
            {selectedApp && (
                <div className="candidate-modal-backdrop" onClick={() => setSelectedApp(null)}>
                    <div className="candidate-modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header-custom">
                            <h4>আবেদনকারীর প্রোফাইল</h4>
                            <button className="btn-close-modal" onClick={() => setSelectedApp(null)}>×</button>
                        </div>
                        <div className="modal-body-custom">
                            <div className="row">
                                <div className="col-md-4 text-center mb-30">
                                    <div className="avatar-preview-lg">
                                        {selectedApp.seeker_profile_picture ? (
                                            <img src={selectedApp.seeker_profile_picture} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            <span style={{ fontSize: '48px' }}>👤</span>
                                        )}
                                    </div>
                                    <h5 className="mt-10">{selectedApp.seeker_name}</h5>
                                    <p className="text-muted font-sm">{selectedApp.seeker_email}</p>
                                    <p className="font-sm"><strong>{selectedApp.seeker_mobile}</strong></p>
                                    <div className="mt-20">
                                        {selectedApp.seeker_resume && (
                                            <a href={selectedApp.seeker_resume} target="_blank" rel="noreferrer" className="btn btn-default w-100 mb-10">CV ডাউনলোড করুন</a>
                                        )}
                                        {selectedApp.status !== 'Shortlisted' && (
                                            <button onClick={() => handleShortlist(selectedApp.id)} className="btn btn-border w-100">শর্টলিস্ট করুন</button>
                                        )}
                                    </div>
                                </div>
                                <div className="col-md-8">
                                    <div className="profile-detail-section mb-30">
                                        <h6>সংক্ষিপ্ত বিবরণ (Bio)</h6>
                                        <p>{selectedApp.seeker_bio || 'কোনো বিবরণ নেই।'}</p>
                                    </div>
                                    <div className="profile-detail-section mb-30">
                                        <h6>দক্ষতা সমূহ (Skills)</h6>
                                        <div className="d-flex flex-wrap gap-2 mt-10">
                                            {selectedApp.seeker_skills?.split(',').map((s, idx) => (
                                                <span key={idx} className="badge bg-light text-dark border px-3 py-2">{s.trim()}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="profile-detail-section mb-30">
                                        <h6>শিক্ষাগত যোগ্যতা</h6>
                                        {selectedApp.seeker_education && Array.isArray(selectedApp.seeker_education) ? (
                                            selectedApp.seeker_education.map((edu, idx) => (
                                                <div key={idx} className="mb-10 p-10 border-bottom">
                                                    <strong>{edu.degree || edu.institution}</strong>
                                                    <p className="font-xs text-muted mb-0">{edu.year || ''}</p>
                                                </div>
                                            ))
                                        ) : <p className="text-muted">তথ্য নেই।</p>}
                                    </div>
                                    <div className="profile-detail-section mb-30">
                                        <h6>কর্মঅভিজ্ঞতা</h6>
                                        {selectedApp.seeker_experience && Array.isArray(selectedApp.seeker_experience) && selectedApp.seeker_experience.length > 0 ? (
                                            selectedApp.seeker_experience.map((exp, idx) => (
                                                <div key={idx} className="mb-10 p-10 border-bottom">
                                                    <strong>{exp.role}</strong>
                                                    <p className="font-sm mb-0">{exp.company}</p>
                                                    <p className="font-xs text-muted mb-0">{exp.duration || ''}</p>
                                                </div>
                                            ))
                                        ) : <p className="text-muted">কোনো অভিজ্ঞতা নেই।</p>}
                                    </div>
                                    {selectedApp.seeker_nid && (
                                        <div className="profile-detail-section">
                                            <h6>এনআইডি কার্ড (NID)</h6>
                                            <img src={selectedApp.seeker_nid} alt="NID Card" style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '10px', border: '1px solid #eee' }} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Bulk Message Modal */}
            {showMessageModal && (
                <div className="candidate-modal-backdrop" onClick={() => setShowMessageModal(false)}>
                    <div className="candidate-modal-content" style={{ maxWidth: '500px' }} onClick={e => e.stopPropagation()}>
                        <div className="modal-header-custom">
                            <h4>{bulkMsgHeader}</h4>
                            <button className="btn-close-modal" onClick={() => setShowMessageModal(false)}>×</button>
                        </div>
                        <div className="modal-body-custom">
                            <div className="form-group mb-4">
                                <label className="form-label">আপনার বার্তা লিখুন:</label>
                                <textarea 
                                    className="form-control" 
                                    rows="5" 
                                    value={bulkMessage} 
                                    onChange={e => setBulkMessage(e.target.value)}
                                    placeholder="আপনার মেসেজ এখানে লিখুন (যেমন: ইন্টারভিউ ডিটেইলস বা পরবর্তী স্টেজ)..."
                                />
                            </div>
                            <div className="d-flex gap-3">
                                <button className="btn btn-border w-100" onClick={() => setShowMessageModal(false)}>বাতিল</button>
                                <button className="btn btn-default w-100" onClick={handleBulkMessage} disabled={!bulkMessage}>মেসেজ পাঠান</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmployerDashboard;
