import { motion, useReducedMotion } from 'framer-motion';
import { defaultViewport, getStaggerContainer, motionStyle, staggerItems } from './scrollMotion';

export function MotionStagger({
    children,
    className = '',
    style,
    once = true,
    amount,
    delay = 0,
    speed = 'default',
    as = 'div',
    ...props
}) {
    const reduceMotion = useReducedMotion();
    const Static = as;

    if (reduceMotion) {
        return (
            <Static className={className} style={style} {...props}>
                {children}
            </Static>
        );
    }

    const Component = motion[as] ?? motion.div;
    const container = getStaggerContainer(speed, delay);

    return (
        <Component
            className={className}
            style={{ ...motionStyle, ...style }}
            initial="hidden"
            whileInView="visible"
            viewport={{ ...defaultViewport, once, amount: amount ?? 0.15 }}
            variants={container}
            {...props}
        >
            {children}
        </Component>
    );
}

export function MotionStaggerItem({
    children,
    className = '',
    style,
    variant = 'silky',
    as = 'div',
    ...props
}) {
    const reduceMotion = useReducedMotion();
    const Static = as;

    if (reduceMotion) {
        return (
            <Static className={className} style={style} {...props}>
                {children}
            </Static>
        );
    }

    const Component = motion[as] ?? motion.div;
    const item = staggerItems[variant] ?? staggerItems.silky;

    return (
        <Component className={className} style={{ ...motionStyle, ...style }} variants={item} {...props}>
            {children}
        </Component>
    );
}
