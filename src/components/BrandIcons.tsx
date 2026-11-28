import type { ReactNode } from 'react';

// Simplified, brand-coloured app marks drawn inline (no external requests).
type P = { size?: number };
const S = ({ size = 28, children, vb = '0 0 48 48' }: P & { children: ReactNode; vb?: string }) => (
  <svg width={size} height={size} viewBox={vb} aria-hidden="true">{children}</svg>
);

export const GmailIcon = (p: P) => (
  <S {...p}>
    <path fill="#fff" d="M6 12h36v26a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" />
    <path fill="#4285F4" d="M6 14v24a2 2 0 0 0 2 2h6V22.5L6 16.5z" />
    <path fill="#34A853" d="M42 14v24a2 2 0 0 1-2 2h-6V22.5l8-6z" />
    <path fill="#FBBC04" d="M34 12v10.5l8-6V14a3 3 0 0 0-4.8-2.4z" />
    <path fill="#EA4335" d="M14 22.5V12l10 7.5L34 12v10.5L24 30z" />
    <path fill="#C5221F" d="M6 14v2.5l8 6V12l-3.2-.4A3 3 0 0 0 6 14z" />
  </S>
);
export const LinkedInIcon = (p: P) => (
  <S {...p}>
    <rect x="4" y="4" width="40" height="40" rx="8" fill="#0A66C2" />
    <rect x="11" y="19" width="5.6" height="18" fill="#fff" />
    <circle cx="13.8" cy="13.6" r="3.4" fill="#fff" />
    <path fill="#fff" d="M20.5 19h5.4v2.6c.9-1.6 2.9-3 5.8-3 5.5 0 6.5 3.6 6.5 8.3V37h-5.6v-8.7c0-2.1 0-4.7-2.9-4.7s-3.3 2.2-3.3 4.600V37h-5.9z" />
  </S>
);
export const GoogleIcon = (p: P) => (
  <S {...p}>
    <path fill="#4285F4" d="M44 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11.2a9.6 9.6 0 0 1-4.2 6.300v5.200h6.800C41.800 36 44 30.800 44 24.500z" />
    <path fill="#34A853" d="M24 45c5.700 0 10.500-1.900 13.800-5.100L31 34.700c-1.900 1.300-4.300 2-7 2-5.400 0-10-3.700-11.600-8.600H5.400v5.300A21 21 0 0 0 24 45z" />
    <path fill="#FBBC04" d="M12.400 28.100a12.600 12.600 0 0 1 0-8.200v-5.300H5.400a21 21 0 0 0 0 18.800z" />
    <path fill="#EA4335" d="M24 11.400c3.100 0 5.800 1.100 8 3.100l6-6A21 21 0 0 0 5.400 14.600l7 5.300c1.600-4.900 6.200-8.500 11.600-8.500z" />
  </S>
);
export const GoogleAdsIcon = (p: P) => (
  <S {...p}>
    <path fill="#FBBC04" d="M17 6.500a4.600 4.600 0 0 1 6.300 1.700l15.500 26.800a4.600 4.600 0 0 1-8 4.600L15.300 12.800A4.600 4.600 0 0 1 17 6.500z" />
    <path fill="#4285F4" d="M9.500 38.500 17 25.600l8 13.700a4.600 4.600 0 0 1-3.700 1.700H13a4.600 4.600 0 0 1-3.500-2.500z" opacity="0" />
    <path fill="#4285F4" d="M16.800 6.500a4.600 4.600 0 0 0-1.700 6.300L30.700 39.600l8-4.600-.1-.2L23.300 8.200a4.600 4.600 0 0 0-6.500-1.700z" opacity="0" />
    <path fill="#4285F4" d="M15.200 12.800 6.600 27.700a4.600 4.600 0 1 0 8 4.600l8.600-14.900z" />
    <circle cx="10.600" cy="36.400" r="5.200" fill="#34A853" />
  </S>
);
export const MetaIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#0866FF" />
    <path fill="none" stroke="#fff" strokeWidth="4.200" strokeLinecap="round" d="M24 24c-2.800-4.800-5.200-8.500-8.300-8.500-3.200 0-5.200 3.700-5.200 8.500s2 8.500 5.200 8.500c3.100 0 5.500-3.700 8.300-8.500zm0 0c2.800 4.800 5.200 8.500 8.300 8.500 3.200 0 5.200-3.700 5.200-8.500s-2-8.500-5.200-8.500c-3.100 0-5.500 3.700-8.300 8.500z" />
  </S>
);
export const CalendlyIcon = (p: P) => (
  <S {...p}>
    <circle cx="24" cy="24" r="21" fill="#006BFF" />
    <path fill="#fff" d="M29.500 29.400c-1.600 1.500-3.400 2.400-5.700 2.400-4.200 0-7.300-3.200-7.300-7.600s3.100-7.700 7.300-7.700c2.300 0 4.100.9 5.700 2.400l2.900-3.300c-2.300-2.100-5-3.200-8.600-3.200-6.200 0-11 4.800-11 11.800 0 7 4.800 11.700 11 11.700 3.600 0 6.300-1.100 8.600-3.200z" />
  </S>
);
export const HubSpotIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#FF7A59" />
    <circle cx="28.500" cy="27" r="6" fill="none" stroke="#fff" strokeWidth="3.200" />
    <rect x="27" y="10" width="3" height="11" rx="1.500" fill="#fff" />
    <circle cx="28.500" cy="9.500" r="2.800" fill="#fff" />
    <path d="M25 22 15 14" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <circle cx="14" cy="13" r="3.200" fill="#fff" />
  </S>
);
export const AnalyticsIcon = (p: P) => (
  <S {...p}>
    <rect x="30" y="6" width="11" height="36" rx="5.500" fill="#F9AB00" />
    <rect x="18" y="18" width="11" height="24" rx="5.500" fill="#E37400" />
    <circle cx="11.500" cy="36.500" r="5.500" fill="#E37400" />
  </S>
);
export const SemrushIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#FF642D" />
    <circle cx="22" cy="22" r="8" fill="none" stroke="#fff" strokeWidth="4" />
    <path d="M28 28 36 36" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" />
  </S>
);
export const PhoneIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#22C55E" />
    <path fill="#fff" d="M18 13c1 0 1.600.600 2 1.600l1.200 3c.300.800.100 1.600-.500 2.200l-1.500 1.500a14 14 0 0 0 6.500 6.500l1.500-1.500c.600-.600 1.400-.800 2.200-.500l3 1.200c1 .400 1.600 1 1.600 2v2.500c0 1.600-1.300 2.800-2.900 2.700C20 33 14 27 13.300 16c-.100-1.600 1.100-3 2.700-3z" />
  </S>
);
export const PageIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#6366F1" />
    <rect x="11" y="12" width="26" height="24" rx="3" fill="#fff" />
    <rect x="11" y="12" width="26" height="6" rx="3" fill="#A5B4FC" />
    <rect x="15" y="22" width="12" height="3" rx="1.500" fill="#6366F1" />
    <rect x="15" y="28" width="18" height="3" rx="1.500" fill="#C7D2FE" />
  </S>
);
export const BookIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#0EA5E9" />
    <path fill="#fff" d="M12 14h10c1 0 2 .8 2 2v18c0-1-1-2-2-2H12zM36 14H26c-1 0-2 .8-2 2v18c0-1 1-2 2-2h10z" />
  </S>
);
export const NurtureIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#EC4899" />
    <path fill="#fff" d="M12 17l24-5-8 24-6-9z" />
    <path fill="#FBCFE8" d="M22 27l14-15-12 9z" />
  </S>
);
export const PipelineIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#8B5CF6" />
    <path fill="#fff" d="M11 13h26l-9 11v9l-8 3V24z" />
  </S>
);
export const RevenueIcon = (p: P) => (
  <S {...p}>
    <rect x="3" y="3" width="42" height="42" rx="10" fill="#10B981" />
    <path d="M11 32l9-9 6 6 11-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 17h8v8" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </S>
);
