import React, { useState, useEffect } from 'react';
import api from '../api';
import { useTranslation } from 'react-i18next';

const EmployerDashboard = () => {
    const [profile, setProfile] = useState(null);
    const [companyName, setCompanyName] = useState('');
    const [description, setDescription] = useState('');
    const [title, setTitle] = useState('');
    const [jobDesc, setJobDesc] = useState('');
    const [location, setLocation] = useState('');
    const [salary, setSalary] = useState('');
    const [requirements, setRequirements] = useState('');
    const [message, setMessage] = useState('');
    const { t } = useTranslation();

    useEffect(() => {
        api.get('employer-profile/').then(res => {
            if (res.data.length > 0) {
                setProfile(res.data[0]);
                setCompanyName(res.data[0].company_name);
                setDescription(res.data[0].description);
            }
        });
    }, []);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            if (profile) {
                await api.patch(`employer-profile/${profile.id}/`, { company_name: companyName, description });
            } else {
                const res = await api.post('employer-profile/', { company_name: companyName, description });
                setProfile(res.data);
            }
            setMessage('প্রোফাইল আপডেট হয়েছে!');
        } catch (err) {
            setMessage('আপডেট করা সম্ভব হয়নি।');
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        if (!companyName || !description) {
            setMessage('চাকরি পোস্ট করার আগে অবশ্যই আপনার কোম্পানির বিবরণ দিতে হবে।');
            return;
        }
        try {
            await api.post('jobs/', { title, description: jobDesc, location, salary, requirements });
            setMessage('চাকরি সফলভাবে পোস্ট করা হয়েছে!');
            setTitle(''); setJobDesc(''); setLocation(''); setSalary(''); setRequirements('');
        } catch (err) {
            setMessage('চাকরি পোস্ট করা সম্ভব হয়নি।');
        }
    };

    return (
        <div className="container mt-90 mb-90">
            <div className="row">
                <div className="col-lg-6">
                    <h3>কোম্পানির তথ্য</h3>
                    <form onSubmit={handleUpdateProfile} className="mt-30">
                        <div className="form-group">
                            <label className="form-label">কোম্পানির নাম</label>
                            <input className="form-control" type="text" value={companyName} onChange={e => setCompanyName(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">বিস্তারিত বিবরণ</label>
                            <textarea className="form-control" value={description} onChange={e => setDescription(e.target.value)} required />
                        </div>
                        <button className="btn btn-default" type="submit">সেভ করুন</button>
                    </form>
                </div>
                <div className="col-lg-6">
                    <h3>নতুন চাকরি পোস্ট করুন</h3>
                    <form onSubmit={handlePostJob} className="mt-30">
                        <div className="form-group">
                            <label className="form-label">চাকরির শিরোনাম</label>
                            <input className="form-control" type="text" value={title} onChange={e => setTitle(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">চাকরির বিবরণ</label>
                            <textarea className="form-control" value={jobDesc} onChange={e => setJobDesc(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">অবস্থান</label>
                            <input className="form-control" type="text" value={location} onChange={e => setLocation(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">বেতন (ঐচ্ছিক)</label>
                            <input className="form-control" type="text" value={salary} onChange={e => setSalary(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">যোগ্যতা সমূহ</label>
                            <textarea className="form-control" value={requirements} onChange={e => setRequirements(e.target.value)} required />
                        </div>
                        <button className="btn btn-default" type="submit">পোস্ট করুন</button>
                    </form>
                    {message && <div className="mt-20 alert alert-info">{message}</div>}
                </div>
            </div>
        </div>
    );
};

export default EmployerDashboard;
