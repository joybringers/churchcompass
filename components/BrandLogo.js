// Shalethe logo: its own church icon and colours, with "ELMORIL™" in front.
// Use this wherever the product shows its logo. `dark` = placed on a dark background.
const NAV = '#1e3a5f';
const GOLD = '#f59e0b';

export default function BrandLogo({ dark = false, size = '17px', className }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55em', whiteSpace: 'nowrap', fontSize: size, fontWeight: 800, lineHeight: 1 }}>
      <span style={{ width: '1.95em', height: '1.95em', borderRadius: '50%', background: GOLD, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <i className="fas fa-church" style={{ color: NAV, fontSize: '0.95em' }} />
      </span>
      <span style={{ color: dark ? '#fff' : '#002050', letterSpacing: '0.02em' }}>
        ELMORIL<sup style={{ fontSize: '0.5em', marginLeft: 1 }}>™</sup>{' '}
        <span style={{ color: dark ? '#fff' : NAV }}>SHALE<span style={{ color: GOLD }}>THE</span></span>
      </span>
    </span>
  );
}
