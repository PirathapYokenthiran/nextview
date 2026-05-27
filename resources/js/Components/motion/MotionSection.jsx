import { motion, useReducedMotion } from 'framer-motion';
import { defaultViewport, motionStyle, scrollVariants } from './scrollMotion';

export default function MotionSection({
    children,
    className = '',
    id,
    style,
    variant = 'reveal',
    once = true,
    amount,
    delay = 0,
    as = 'section',
    ...props
}) {
    const reduceMotion = useReducedMotion();
    const Static = as;

    if (variant === 'none' || reduceMotion) {
        return (
            <Static id={id} className={className} style={style} {...props}>
                {children}
            </Static>
        );
    }

    const base = scrollVariants[variant] ?? scrollVariants.reveal;
    const Component = motion[as] ?? motion.section;

    return (
        <Component
            id={id}
            className={className}
            style={{ ...motionStyle, ...style }}
            initial="hidden"
            whileInView="visible"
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
