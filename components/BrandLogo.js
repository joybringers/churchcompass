// ELMORIL brand lockup: the ELMORIL mark, "ELMORIL™" and the app name.
// Use this wherever the product shows its logo. `dark` = placed on a dark background.
export default function BrandLogo({ app = 'Shalethe', dark = false, size = '17px', className }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45em', whiteSpace: 'nowrap', fontSize: size, fontWeight: 800, lineHeight: 1 }}>
      <span style={{ display: 'inline-flex', background: dark ? '#fff' : 'transparent', borderRadius: 6, padding: dark ? '3px 5px' : 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/elmoril-mark.png" alt="" style={{ height: '1.55em', width: 'auto' }} />
      </span>
      <span style={{ color: dark ? '#fff' : '#002050' }}>
        ELMORIL<sup style={{ fontSize: '0.5em', marginLeft: 1 }}>™</sup>{' '}
        <span style={{ color: dark ? '#0098f8' : '#0070f8' }}>{app}</span>
      </span>
    </span>
  );
}
