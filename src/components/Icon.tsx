import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'arrow' | 'back' | 'boundary' | 'calendar' | 'check' | 'eye' | 'heart'
  | 'location' | 'manager' | 'mic' | 'orbit' | 'profile' | 'shield' | 'sliders'
  | 'spark' | 'talk' | 'users';

export function Icon({ name, size = 22, color = '#141312' }: { name: IconName; size?: number; color?: string }) {
  const common = { fill: 'none', stroke: color, strokeWidth: 1.9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden>
      {name === 'heart' && <><Path {...common} d="M12 20.2c-1.2-1.2-7.8-5.8-9.3-9.2C1.1 7.4 3.1 4 6.7 4c2.2 0 4.1 1.3 5.3 3.1C13.2 5.3 15.1 4 17.3 4c3.6 0 5.6 3.4 4 7-1.5 3.4-8.1 8-9.3 9.2Z" /><Path {...common} d="M15.5 15.2h3.2" /></>}
      {name === 'talk' && <><Path {...common} d="M4 5h16v11H10l-5 4v-4H4Z" /><Path {...common} d="M8 9h8M8 12h5" /></>}
      {name === 'spark' && <><Path {...common} d="m12 2 2.2 6.2L20 10l-5.8 1.8L12 18l-2.2-6.2L4 10l5.8-1.8Z" /><Path {...common} d="m19 16 .9 2.5L22 19l-2.1.5L19 22l-.9-2.5L16 19l2.1-.5Z" /></>}
      {name === 'shield' && <><Path {...common} d="m12 2 8 3v6c0 5.5-3.3 8.6-8 11-4.7-2.4-8-5.5-8-11V5Z" /><Path {...common} d="m8.5 12 2.2 2.2 4.8-5" /></>}
      {name === 'calendar' && <><Rect {...common} x="3" y="5" width="18" height="16" rx="4" /><Path {...common} d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 18h2" /></>}
      {(name === 'profile' || name === 'manager') && <><Circle {...common} cx="12" cy="8" r="4" /><Path {...common} d="M4 21c.8-5 3.4-7 8-7s7.2 2 8 7" /></>}
      {name === 'users' && <><Circle {...common} cx="9" cy="8" r="3.5" /><Circle {...common} cx="17" cy="9" r="2.5" /><Path {...common} d="M2.5 20c.8-4.5 3-6.5 6.5-6.5s5.7 2 6.5 6.5M15 14.5c3.8-.5 5.8 1.4 6.5 4.5" /></>}
      {name === 'orbit' && <><Circle {...common} cx="12" cy="12" r="3" /><Ellipse {...common} cx="12" cy="12" rx="10" ry="4.5" transform="rotate(28 12 12)" /><Ellipse {...common} cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-28 12 12)" /></>}
      {name === 'eye' && <><Path {...common} d="M2 12c2.2-4.3 5.5-6.5 10-6.5s7.8 2.2 10 6.5c-2.2 4.3-5.5 6.5-10 6.5S4.2 16.3 2 12Z" /><Circle {...common} cx="12" cy="12" r="3" /></>}
      {name === 'boundary' && <><Path {...common} d="M2.5 20 8 9l4 7 3-5 6.5 9Z" /><Path {...common} d="M6 20h15" /></>}
      {name === 'location' && <><Path {...common} d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><Circle {...common} cx="12" cy="10" r="2.5" /></>}
      {name === 'sliders' && <><Path {...common} d="M4 6h16M4 12h16M4 18h16" /><Circle cx="9" cy="6" r="2" fill={color} /><Circle cx="16" cy="12" r="2" fill={color} /><Circle cx="7" cy="18" r="2" fill={color} /></>}
      {name === 'arrow' && <Path {...common} d="M5 12h14M14 7l5 5-5 5" />}
      {name === 'back' && <Path {...common} d="M19 12H5M10 7l-5 5 5 5" />}
      {name === 'check' && <Path {...common} d="m5 12 4.5 4.5L19 7" />}
      {name === 'mic' && <><Rect {...common} x="8" y="3" width="8" height="13" rx="4" /><Path {...common} d="M5 11c0 4 2.5 7 7 7s7-3 7-7M12 18v3M9 21h6" /></>}
    </Svg>
  );
}
