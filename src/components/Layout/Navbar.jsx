import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    React.useEffect(() => {
        if (mobileOpen) {
            document.body.classList.add('mobile-menu-active');
        } else {
            document.body.classList.remove('mobile-menu-active');
        }
    }, [mobileOpen]);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
        window.location.reload();
    };

    return (
        <>
            <header className="header sticky-bar">
                <div className="container">
                    <div className="main-header">
                        <div className="header-left">
                            <div className="header-logo">
                                <Link to="/" className="d-flex align-items-center" style={{ textDecoration: 'none' }}>
                                    <img alt="চাকরিরবাজার" src="/assets/imgs/theme/favicon.svg" style={{ width: '32px', height: '32px', marginRight: '10px' }} />
                                    <h4 style={{ color: '#3c65f5', fontWeight: 'bold', margin: 0 }}>চাকরিরবাজার</h4>
                                </Link>
                            </div>
                            <div className="header-nav">
                                <nav className="nav-main-menu d-none d-xl-block">
                                    <ul className="main-menu">
                                        <li><Link to="/">হোম</Link></li>
                                        <li><Link to="/jobs">চাকরি খুঁজুন</Link></li>
                                        {user?.role === 'Employer' && (
                                            <li><Link to="/post-job">ড্যাশবোর্ড</Link></li>
                                        )}
                                        {user?.role === 'JobSeeker' && (
                                            <li><Link to="/profile">ড্যাশবোর্ড</Link></li>
                                        )}
                                        <li><Link to="/about">আমাদের সম্পর্কে</Link></li>
                                        {!user && (
                                            <>
                                                <li><Link to="/login" style={{ color: '#3c65f5', fontWeight: 600 }}>লগইন</Link></li>
                                                <li><Link to="/register" className="btn btn-default btn-shadow ml-10" style={{ padding: '8px 20px', fontSize: '14px' }}>নিবন্ধন</Link></li>
                                            </>
                                        )}
                                    </ul>
                                </nav>
                                <div className={`burger-icon burger-icon-white d-inline-block d-xl-none ${mobileOpen ? 'burger-close' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
                                    <span className="burger-icon-top"></span>
                                    <span className="burger-icon-mid"></span>
                                    <span className="burger-icon-bottom"></span>
                                </div>
                            </div>
                        </div>
                        <div className="header-right">
                            <div className="block-signin">
                                {user ? (
                                    <>
                                        <span className="text-link-bd-btom mr-20" style={{ color: '#3c65f5', fontWeight: 600 }}>
                                            👤 {user.username}
                                        </span>
                                        <button onClick={handleLogout} className="btn-logout-nav hover-up d-none d-lg-inline-block" style={{ marginLeft: '16px' }}>
                                            লগআউট
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" className="text-link-bd-btom hover-up">লগইন করুন</Link>
                                        <Link to="/register" className="btn btn-default btn-shadow ml-40 hover-up">নিবন্ধন করুন</Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Navigation */}
            <div className={`mobile-header-active mobile-header-wrapper-style perfect-scrollbar ${mobileOpen ? 'sidebar-visible' : ''}`} style={{ display: 'block' }}>
                <div className="mobile-header-wrapper-inner">
                    <div className="mobile-header-top">
                        <div className="header-logo">
                            <Link to="/" onClick={() => setMobileOpen(false)} className="d-flex align-items-center" style={{ textDecoration: 'none' }}>
                                <img alt="চাকরিরবাজার" src="/assets/imgs/theme/favicon.svg" style={{ width: '32px', height: '32px', marginRight: '10px' }} />
                                <h4 style={{ color: '#3c65f5', fontWeight: 'bold', margin: 0 }}>চাকরিরবাজার</h4>
                            </Link>
                        </div>
                        <div className={`burger-icon burger-icon-white ${mobileOpen ? 'burger-close' : ''}`} onClick={() => setMobileOpen(false)}>
                            <span className="burger-icon-top"></span>
                            <span className="burger-icon-mid"></span>
                            <span className="burger-icon-bottom"></span>
                        </div>
                    </div>
                    <div className="mobile-header-content-area">
                        <div className="mobile-menu-wrap">
                            <nav>
                                <ul className="mobile-menu font-heading">
                                    <li><Link to="/" onClick={() => setMobileOpen(false)}>হোম</Link></li>
                                    <li><Link to="/jobs" onClick={() => setMobileOpen(false)}>চাকরি খুঁজুন</Link></li>
                                    {user?.role === 'Employer' && <li><Link to="/post-job" onClick={() => setMobileOpen(false)}>ড্যাশবোর্ড</Link></li>}
                                    {user?.role === 'JobSeeker' && <li><Link to="/profile" onClick={() => setMobileOpen(false)}>ড্যাশবোর্ড</Link></li>}
                                    <li><Link to="/about" onClick={() => setMobileOpen(false)}>আমাদের সম্পর্কে</Link></li>
                                </ul>
                            </nav>
                        </div>
                        <div className="mobile-account">
                            {user ? (
                                <div className="px-20">
                                    <div className="mb-15" style={{ fontWeight: 600, color: '#3c65f5' }}>👤 {user.username}</div>
                                    <button onClick={handleLogout} className="btn btn-default w-100">লগআউট</button>
                                </div>
                            ) : (
                                <div className="px-20">
                                    <Link to="/login" onClick={() => setMobileOpen(false)} className="btn btn-border w-100 mb-10">লগইন করুন</Link>
                                    <Link to="/register" onClick={() => setMobileOpen(false)} className="btn btn-default w-100">নিবন্ধন করুন</Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {mobileOpen && <div className="body-overlay-1" onClick={() => setMobileOpen(false)}></div>}
        </>
    );
};

export default Navbar;
