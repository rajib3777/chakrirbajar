import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer mt-50">
            <div className="container">
                <div className="row">
                    <div className="col-md-4 col-sm-12">
                        <Link to="/" className="d-flex align-items-center" style={{ textDecoration: 'none', marginBottom: '20px' }}>
                            <img alt="চাকরিরবাজার" src="/assets/imgs/theme/favicon.svg" style={{ width: '32px', height: '32px', marginRight: '10px' }} />
                            <h4 style={{ color: '#3c65f5', fontWeight: 'bold' }}>চাকরিরবাজার</h4>
                        </Link>
                        <div className="mt-20 mb-20">
                            চাকরিরবাজার বাংলাদেশের সবচেয়ে সহজ ও বিশ্বস্ত জব পোর্টাল। বিনামূল্যে চাকরি খুঁজুন, পোস্ট করুন এবং আপনার ক্যারিয়ার গড়ুন।
                        </div>
                        <div className="footer-social">
                            <a href="#" className="icon-socials icon-facebook"></a>
                            <a href="#" className="icon-socials icon-twitter"></a>
                            <a href="#" className="icon-socials icon-instagram"></a>
                            <a href="#" className="icon-socials icon-linkedin"></a>
                        </div>
                    </div>
                    <div className="col-md-2 col-xs-6">
                        <h6>আমাদের সম্পর্কে</h6>
                        <ul className="menu-footer mt-40">
                            <li><Link to="/">হোম</Link></li>
                            <li><Link to="/about">আমাদের সম্পর্কে</Link></li>
                            <li><Link to="/jobs">চাকরি খুঁজুন</Link></li>
                            <li><Link to="/register">নিবন্ধন করুন</Link></li>
                            <li><Link to="/login">লগইন করুন</Link></li>
                        </ul>
                    </div>
                    <div className="col-md-2 col-xs-6">
                        <h6>চাকরির ক্যাটাগরি</h6>
                        <ul className="menu-footer mt-40">
                            <li><Link to="/jobs">সফটওয়্যার ডেভেলপমেন্ট</Link></li>
                            <li><Link to="/jobs">মার্কেটিং</Link></li>
                            <li><Link to="/jobs">ডিজাইন</Link></li>
                            <li><Link to="/jobs">ব্যাংকিং</Link></li>
                        </ul>
                    </div>
                    <div className="col-md-2 col-xs-6">
                        <h6>নিয়োগকর্তাদের জন্য</h6>
                        <ul className="menu-footer mt-40">
                            <li><Link to="/post-job">চাকরি পোস্ট করুন</Link></li>
                            <li><Link to="/register">নিবন্ধন করুন</Link></li>
                            <li><a href="#">মূল্য তালিকা</a></li>
                            <li><a href="#">সাহায্য</a></li>
                        </ul>
                    </div>
                    <div className="col-md-2 col-xs-6">
                        <h6>সহায়তা</h6>
                        <ul className="menu-footer mt-40">
                            <li><a href="#">গোপনীয়তা নীতি</a></li>
                            <li><a href="#">ব্যবহারের শর্তাবলি</a></li>
                            <li><a href="#">জিজ্ঞাসিত প্রশ্ন</a></li>
                            <li><a href="#">যোগাযোগ</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom mt-50">
                    <div className="row">
                        <div className="col-md-6">
                            কপিরাইট © {new Date().getFullYear()} <Link to="/"><strong>চাকরিরবাজার</strong></Link>। সর্বস্বত্ব সংরক্ষিত
                        </div>
                        <div className="col-md-6 text-md-end text-start">
                            <div className="footer-social">
                                <a href="#" className="icon-socials icon-facebook"></a>
                                <a href="#" className="icon-socials icon-twitter"></a>
                                <a href="#" className="icon-socials icon-instagram"></a>
                                <a href="#" className="icon-socials icon-linkedin"></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
