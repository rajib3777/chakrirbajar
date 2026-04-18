import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useTranslation } from 'react-i18next';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [isEmployer, setIsEmployer] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('register/', {
                username,
                email,
                mobile,
                password,
                role: isEmployer ? 'Employer' : 'JobSeeker'
            });
            localStorage.setItem('access_token', res.data.token); // Backend returns 'token' now
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/');
            window.location.reload();
        } catch (err) {
            let errMsg = 'নিবন্ধন করা সম্ভব হয়নি।';
            const data = err.response?.data;
            if (data) {
                if (data.error) {
                    errMsg = data.error;
                } else {
                    const firstKey = Object.keys(data)[0];
                    if (Array.isArray(data[firstKey])) {
                        let text = data[firstKey][0].toLowerCase();
                        if (firstKey === 'username') {
                            if (text.includes('already exists')) errMsg = 'এই ইউজারনেমটি আগে থেকেই ব্যবহৃত হচ্ছে। অন্য কোনো নাম চেষ্টা করুন।';
                            else errMsg = 'ইউজারনেম এ কোনো স্পেস বা স্পেশাল ক্যারেক্টার ব্যবহার করা যাবে না। শুধুমাত্র অক্ষর, সংখ্যা এবং @/./+/-/_ ব্যবহার করুন।';
                        } else if (firstKey === 'email') {
                            if (text.includes('already exists')) errMsg = 'এই ইমেইলটি আগে থেকেই ব্যবহৃত হচ্ছে।';
                            else errMsg = 'সঠিক ইমেইল ঠিকানা প্রদান করুন।';
                        } else if (firstKey === 'mobile') {
                            errMsg = 'এই মোবাইল নম্বরটি আগে থেকেই ব্যবহৃত হচ্ছে অথবা নম্বরটি সঠিক নয়।';
                        } else {
                            errMsg = data[firstKey][0];
                        }
                    }
                }
            }
            setError(errMsg);
        }
    };

    return (
        <section className="section-box mt-90 mb-90">
            <div className="container">
                <div className="row">
                    <div className="col-lg-5 col-md-8 col-sm-10 col-12 mx-auto">
                        <div className="login-register-guide">
                            <h2 className="section-title text-center mb-10">{t('register')}</h2>
                            <p className="font-sm text-center text-muted mb-30">আমাদের সাথে যুক্ত হয়ে সেরা ক্যারিয়ার গড়ুন। একাউন্ট তৈরি করতে অবশ্যই একটি সচল মোবাইল নম্বর প্রদান করুন।</p>
                            {error && <div className="alert alert-danger">{error}</div>}
                            <form className="login-register text-start mt-20" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label className="form-label">ইউজারনেম</label>
                                    <input className="form-control" type="text" value={username} onChange={e => setUsername(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">ইমেইল</label>
                                    <input className="form-control" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">মোবাইল নম্বর <span className="text-danger">*</span></label>
                                    <input className="form-control" type="text" placeholder="01XXXXXXXXX" value={mobile} onChange={e => setMobile(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">পাসওয়ার্ড</label>
                                    <input className="form-control" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">আপনি কি একজন?</label>
                                    <div className="d-flex">
                                        <div className="mr-20">
                                            <input type="radio" checked={!isEmployer} onChange={() => setIsEmployer(false)} /> চাকরিপ্রার্থী
                                        </div>
                                        <div>
                                            <input type="radio" checked={isEmployer} onChange={() => setIsEmployer(true)} /> নিয়োগকর্তা
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <button className="btn btn-default btn-shadow hover-up w-100" type="submit">{t('register')}</button>
                                </div>
                                <div className="text-center mt-20">
                                    ইতিমধ্যে একাউন্ট আছে? <Link to="/login">লগইন করুন</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Register;
