import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import SiteNavbar from '@/Components/SiteNavbar';
import PopupManager from '@/Components/PopupManager';

export default function SiteLayout({ children, className = '', style = {} }) {
    return (
        <LazyMotion features={domAnimation}>
            <MotionConfig reducedMotion="user" transition={{ ease: [0.19, 1, 0.22, 1] }}>
                <div className={`flex min-h-screen flex-col text-white ${className}`} style={{ backgroundColor: 'rgb(34, 21, 22)', ...style }}>
                    <PopupManager />
                    <SiteNavbar />
                    <main className="flex-1 min-h-0">{children}</main>
                </div>
            </MotionConfig>
        </LazyMotion>
    );
}
