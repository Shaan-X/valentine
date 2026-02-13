export default function FloatingHearts() {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            gap: '0.25rem',
            padding: '0.5rem 0',
            pointerEvents: 'none'
        }}>
            {[...Array(15)].map((_, i) => (
                <span key={i} style={{ fontSize: 'clamp(1rem, 4vw, 1.5rem)' }}>
                    💖
                </span>
            ))}
        </div>
    );
}
