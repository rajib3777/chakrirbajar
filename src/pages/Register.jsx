import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useTranslation } from 'react-i18next';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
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
                password,
                is_employer: isEmployer,
                is_candidate: !isEmployer
            });
            localStorage.setItem('access_token', res.data.access);
            localStorage.setItem('refresh_token', res.data.refresh);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/');
            window.location.reload();
        } catch (err) {
            setError('নিবন্ধন করা সম্ভব হয়নি। এই ইউজারনেম সম্ভবত ইতিমধ্যে ব্যবহৃত।');
        }
    };

    return (
        <section className="section-box mt-90 mb-90">
            <div className="container">
                <div className="row">
                    <div className="col-lg-5 col-md-8 col-sm-10 col-12 mx-auto">
                        <div className="login-register-guide">
                            <h2 className="section-title text-center mb-10">{t('register')}</h2>
                            <p className="font-sm text-center text-muted mb-30">আমাদের সাথে যুক্ত হয়ে সেরা ক্যারিয়ার গড়ুন।</p>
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
