import { motion, useReducedMotion } from 'framer-motion';
import { defaultViewport, motionStyle, scrollVariants } from './scrollMotion';

export default function MotionReveal({
    children,
    className = '',
    style,
    variant = 'reveal',
    once = true,
    amount,
    delay = 0,
    as = 'div',
    onViewportEnter,
    ...props
}) {
    const reduceMotion = useReducedMotion();

    if (reduceMotion) {
        const Static = as;
        return (
            <Static className={className} style={style} {...props}>
                {children}
            </Static>
        );
    }

    const Component = motion[as] ?? motion.div;
    const base = scrollVariants[variant] ?? scrollVariants.reveal;

    return (
        <Component
            className={className}
            style={{ ...motionStyle, ...style }}
            initial="hidden"
            whileInView="visible"
            onViewportEnter={onViewportEnter}
            viewport={{ ...defaultViewport, once, amount: amount ?? defaultViewport.amount }}
            variants={{
                hidden: base.hidden,
                visible: {
                    ...base.visible,
                    transition: {
                        ...base.visible.transition,
                        delay,
                    },
                },
            }}
            {...props}
        >
            {children}
        </Component>
    );
}
