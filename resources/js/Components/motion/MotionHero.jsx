import { motion, useReducedMotion } from 'framer-motion';
import { heroItemVariant, heroStaggerContainer, motionStyle } from './scrollMotion';

export function MotionHero({ children, className = '', style, ...props }) {
    const reduceMotion = useReducedMotion();

    if (reduceMotion) {
        return (
            <div className={className} style={style} {...props}>
                {children}
            </div>
        );
    }

    return (
        <motion.div
            className={className}
            style={{ ...motionStyle, ...style }}
            initial="hidden"
            animate="visible"
            variants={heroStaggerContainer}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export function MotionHeroItem({ children, className = '', style, ...props }) {
    const reduceMotion = useReducedMotion();

    if (reduceMotion) {
        return (
            <div className={className} style={style} {...props}>
                {children}
            </div>
        );
    }

    return (
        <motion.div className={className} style={{ ...motionStyle, ...style }} variants={heroItemVariant} {...props}>
            {children}
        </motion.div>
    );
}
