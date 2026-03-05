import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useTranslation } from 'react-i18next';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('login/', { username, password });
            localStorage.setItem('access_token', res.data.access);
            localStorage.setItem('refresh_token', res.data.refresh);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/');
            window.location.reload();
        } catch (err) {
            setError('ইউজারনেম বা পাসওয়ার্ড সঠিক নয়।');
        }
    };

    return (
        <section className="section-box mt-90 mb-90">
            <div className="container">
                <div className="row">
                    <div className="col-lg-5 col-md-8 col-sm-10 col-12 mx-auto">
                        <div className="login-register-guide">
                            <h2 className="section-title text-center mb-10">{t('sign_in')}</h2>
                            <p className="font-sm text-center text-muted mb-30">আবার স্বাগতম! আপনার একাউন্টে প্রবেশ করুন।</p>
                            {error && <div className="alert alert-danger">{error}</div>}
                            <form className="login-register text-start mt-20" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label className="form-label">ইউজারনেম</label>
                                    <input className="form-control" type="text" value={username} onChange={e => setUsername(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">পাসওয়ার্ড</label>
                                    <input className="form-control" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <button className="btn btn-default btn-shadow hover-up w-100" type="submit" name="login">{t('sign_in')}</button>
                                </div>
                                <div className="text-center mt-20">
                                    একাউন্ট নেই? <Link to="/register">এখানে নিবন্ধন করুন</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Login;
