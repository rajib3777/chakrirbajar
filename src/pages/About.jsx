import React from 'react';

const About = () => {
    return (
        <main className="main">
            <section className="section-box">
                <div className="breadcrumb-wrapper" style={{ background: 'linear-gradient(135deg,#3c65f5,#05c3ff)', padding: '60px 0', color: '#fff', textAlign: 'center' }}>
                    <div className="container">
                        <h1 className="heading-banner" style={{ color: '#fff' }}>আমাদের সম্পর্কে</h1>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px', marginTop: '10px' }}>চাকরিরবাজার - বাংলাদেশের সবচেয়ে নির্ভরযোগ্য জব পোর্টাল</p>
                    </div>
                </div>
            </section>

            <section className="section-box mt-70">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-30">
                            <h2 className="section-title mb-20">আমাদের লক্ষ্য ও উদ্দেশ্য</h2>
                            <p className="color-text-paragraph" style={{ fontSize: '16px', lineHeight: '1.8' }}>
                                <strong>চাকরিরবাজার</strong>-এর মূল লক্ষ্য হলো বাংলাদেশের চাকরিপ্রার্থী এবং নিয়োগকর্তাদের মধ্যে একটি দ্রুত, সহজ এবং বিশ্বস্ত সেতুবন্ধন তৈরি করা। আমরা বিশ্বাস করি যে, সঠিক কর্মসংস্থান একটি মানুষের জীবন বদলে দিতে পারে এবং দেশের অর্থনীতিতে ইতিবাচক প্রভাব ফেলতে পারে।
                            </p>
                            <p className="color-text-paragraph mt-20" style={{ fontSize: '16px', lineHeight: '1.8' }}>
                                আমাদের প্ল্যাটফর্মের মাধ্যমে আমরা বেকারত্ব দূর করতে এবং দক্ষ জনশক্তিকে তাদের যোগ্য কর্মস্থলে পৌঁছে দিতে নিরলসভাবে কাজ করে যাচ্ছি। আধুনিক প্রযুক্তি ব্যবহার করে আমরা চাকরি খোঁজার পুরো প্রক্রিয়াটিকে অত্যন্ত সহজ করে তুলেছি।
                            </p>
                        </div>
                        <div className="col-lg-6 mb-30 text-center">
                            <img src="/assets/imgs/theme/working.svg" alt="আমাদের লক্ষ্য" style={{ maxWidth: '100%', height: 'auto', borderRadius: '12px' }} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-box mt-70" style={{ background: '#f8f9ff', padding: '80px 0' }}>
                <div className="container">
                    <div className="text-center mb-50">
                        <h2 className="section-title">কেন আমাদের বেছে নেবেন?</h2>
                        <p className="color-text-paragraph mt-10">অন্যান্য জব পোর্টাল থেকে আমরা যেভাবে আলাদা</p>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="card-grid hover-up" style={{ padding: '40px', background: '#fff', borderRadius: '16px', border: '1px solid #e8e8e8', textAlign: 'center' }}>
                                <div className="icon-wrap mb-20" style={{ fontSize: '40px' }}>🎯</div>
                                <h4 style={{ fontWeight: 600 }}>সঠিক চাকরি</h4>
                                <p className="color-text-paragraph mt-10" style={{ fontSize: '14px' }}>আপনার দক্ষতা এবং অভিজ্ঞতার সাথে সামঞ্জস্যপূর্ণ চাকরি খুঁজে পাওয়া এখন আরও সহজ।</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="card-grid hover-up" style={{ padding: '40px', background: '#fff', borderRadius: '16px', border: '1px solid #e8e8e8', textAlign: 'center' }}>
                                <div className="icon-wrap mb-20" style={{ fontSize: '40px' }}>⚡</div>
                                <h4 style={{ fontWeight: 600 }}>দ্রুত আবেদন</h4>
                                <p className="color-text-paragraph mt-10" style={{ fontSize: '14px' }}>মাত্র এক ক্লিকেই আপনার পছন্দের চাকরিতে আবেদন করুন কোনো ঝামেলা ছাড়াই।</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="card-grid hover-up" style={{ padding: '40px', background: '#fff', borderRadius: '16px', border: '1px solid #e8e8e8', textAlign: 'center' }}>
                                <div className="icon-wrap mb-20" style={{ fontSize: '40px' }}>🛡️</div>
                                <h4 style={{ fontWeight: 600 }}>শতভাগ বিশ্বস্ত</h4>
                                <p className="color-text-paragraph mt-10" style={{ fontSize: '14px' }}>প্রতিটি নিয়োগকর্তা এবং বিজ্ঞাপন যাচাই করে প্রকাশ করা হয়, যাতে আপনি থাকেন নিরাপদ।</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-box mt-70 mb-70">
                <div className="container">
                    <div className="bg-banner-about" style={{ background: 'linear-gradient(135deg,#3c65f5,#05c3ff)', borderRadius: '24px', padding: '60px', color: '#fff', textAlign: 'center' }}>
                        <h2 style={{ color: '#fff', fontWeight: 700 }}>আজই আপনার ক্যারিয়ার শুরু করুন</h2>
                        <p className="mt-20 mb-30" style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px' }}>হাজারো চাকরির সুযোগ আপনার অপেক্ষায়। দেরি না করে এখনই আমাদের সাথে যুক্ত হন।</p>
                        <div className="d-flex justify-content-center" style={{ gap: '20px' }}>
                            <a href="/register" className="btn btn-default" style={{ background: '#fff', color: '#3c65f5', fontWeight: 700 }}>নিবন্ধন করুন</a>
                            <a href="/jobs" className="btn btn-border" style={{ background: 'transparent', borderColor: '#fff', color: '#fff' }}>চাকরি খুঁজুন</a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
