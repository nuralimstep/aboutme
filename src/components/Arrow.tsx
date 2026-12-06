type Direction = 'up' | 'up-right' | 'down-right' | 'down-left';

export function Arrow({ direction = 'up-right' }: { direction?: Direction }) {
 return <span className={`arrow-icon arrow-${direction}`} aria-hidden="true" />;
}
