import MotionReveal from './MotionReveal';

const fromVariant = {
    left: 'slideRight',
    right: 'slideLeft',
    up: 'reveal',
};

/** Two-column friendly reveal — content slides in from its natural side */
export default function MotionColumn({
    children,
    from = 'up',
    className = '',
    delay = 0,
    ...props
}) {
    return (
        <MotionReveal
            variant={fromVariant[from] ?? 'reveal'}
            className={className}
            delay={delay}
            {...props}
        >
            {children}
        </MotionReveal>
    );
}
