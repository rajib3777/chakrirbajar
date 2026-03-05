import React, { useState, useEffect } from 'react';
import api from '../api';

const CandidateProfile = () => {
    const [profile, setProfile] = useState(null);
    const [skills, setSkills] = useState('');
    const [education, setEducation] = useState('');
    const [cvFile, setCvFile] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        api.get('candidate-profile/').then(res => {
            if (res.data.length > 0) {
                setProfile(res.data[0]);
                setSkills(res.data[0].skills || '');
                setEducation(res.data[0].education || '');
            }
        });
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('skills', skills);
        formData.append('education', education);
        if (cvFile) formData.append('cv_file', cvFile);

        try {
            if (profile) {
                await api.patch(`candidate-profile/${profile.id}/`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                const res = await api.post('candidate-profile/', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setProfile(res.data);
            }
            setMessage('প্রোফাইল আপডেট হয়েছে!');
        } catch (err) {
            setMessage('আপডেট করা সম্ভব হয়নি।');
        }
    };

    return (
        <div className="container mt-90 mb-90">
            <div className="row">
                <div className="col-lg-6 mx-auto">
                    <h3 className="mb-30">আপনার প্রোফাইল আপডেট করুন</h3>
                    <p className="mb-30 text-muted">মনে রাখবেন, আবেদন করার আগে অবশ্যই সিভি আপলোড করতে হবে।</p>
                    <form onSubmit={handleUpdate}>
                        <div className="form-group">
                            <label className="form-label">দক্ষতা সমূহ</label>
                            <textarea className="form-control" value={skills} onChange={e => setSkills(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">শিক্ষাগত যোগ্যতা</label>
                            <textarea className="form-control" value={education} onChange={e => setEducation(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">আপনার সিভি (PDF)</label>
                            <input className="form-control" type="file" onChange={e => setCvFile(e.target.files[0])} />
                            {profile?.cv_file && <p className="mt-10">বর্তমান সিভি: <a href={profile.cv_file} target="_blank" rel="noreferrer">এখানে দেখুন</a></p>}
                        </div>
                        <button className="btn btn-default w-100" type="submit">সেভ করুন</button>
                    </form>
                    {message && <div className="mt-20 alert alert-info">{message}</div>}
                </div>
            </div>
        </div>
    );
};

export default CandidateProfile;
