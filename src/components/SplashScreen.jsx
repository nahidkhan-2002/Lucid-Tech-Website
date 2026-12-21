import { useEffect, useRef, useState } from 'react';
import logoImg from '../../assets/logos/logo.png';

export default function SplashScreen({ onDone }) {
    const [out, setOut] = useState(false);
    const doneRef = useRef(onDone);
    doneRef.current = onDone;

    useEffect(() => {
        const t1 = setTimeout(() => setOut(true), 1900);
        const t2 = setTimeout(() => doneRef.current(), 2900);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    const ease = 'ease-[cubic-bezier(0.76,0,0.24,1)]';

    return (
        <div className={`fixed inset-0 z-[100] overflow-hidden ${out ? 'pointer-events-none' : ''}`}>
            <div
                className={`absolute inset-x-0 top-0 h-1/2 bg-navy-900 transition-transform duration-[900ms] ${ease} ${out ? '-translate-y-full' : ''
                    }`}
            />
            <div
                className={`absolute inset-x-0 bottom-0 h-1/2 bg-navy-900 transition-transform duration-[900ms] ${ease} ${out ? 'translate-y-full' : ''
                    }`}
            />

            <div
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${out ? 'scale-90 opacity-0' : 'opacity-100'
                    }`}
            >
                <div className="splash-logo rounded-2xl bg-white px-8 py-5 shadow-[0_0_60px_rgba(16,185,129,0.35)]">
                    <img src={logoImg} alt="LUCID Tech" className="h-12 w-auto object-contain sm:h-16" />
                </div>
                <div className="mt-8 h-0.5 w-48 overflow-hidden rounded-full bg-white/15">
                    <div className="splash-bar h-full w-full bg-emerald-400" />
                </div>
                <p className="mt-4 text-xs font-medium tracking-[0.3em] text-emerald-100/70">LOADING</p>
            </div>
        </div>
    );
}
