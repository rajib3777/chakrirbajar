import React from 'react';
import useCountUp from '../../hooks/useCountUp';

// Converts number to Bengali digits
const toBengaliNum = (num) => {
    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(num).replace(/\d/g, d => bengaliDigits[d]);
};

// Formats with commas (Bangladeshi/Indian style: 1,00,000)
const formatBD = (num) => {
    const str = String(num);
    if (str.length <= 3) return str;
    const last3 = str.slice(-3);
    const rest = str.slice(0, -3);
    const formatted = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
    return formatted;
};

const CountUpNumber = ({ end, suffix = '+', duration = 2000, label }) => {
    const { count, ref } = useCountUp(end, duration);
    return (
        <div ref={ref} className="text-center">
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '32px', margin: 0 }}>
                {toBengaliNum(formatBD(count))}{suffix}
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.85)', marginTop: '4px' }}>{label}</p>
        </div>
    );
};

export default CountUpNumber;
