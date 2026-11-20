type P = { className?: string };
const base = { "aria-hidden": true, focusable: false, viewBox: "0 0 24 24", width: 24, height: 24 } as const;

export const IconWhatsApp = ({ className }: P) => (
  <svg {...base} className={className} fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.200 8.200 0 0 1-4.200-1.150l-.300-.180-2.960.780.790-2.890-.200-.300A8.200 8.200 0 1 1 12 20.200Zm4.500-6.140c-.250-.120-1.460-.720-1.680-.800-.230-.080-.390-.120-.560.120-.160.250-.640.800-.780.970-.140.160-.290.180-.530.060-.250-.120-1.040-.380-1.980-1.220-.730-.650-1.230-1.460-1.370-1.700-.140-.250-.020-.380.110-.500.110-.110.250-.290.370-.430.120-.140.160-.250.250-.410.080-.160.040-.310-.020-.430-.060-.120-.560-1.340-.760-1.840-.200-.480-.410-.420-.560-.420h-.480c-.160 0-.430.060-.660.310-.230.250-.860.840-.860 2.050s.880 2.380 1 2.540c.120.160 1.740 2.660 4.220 3.730.590.250 1.050.410 1.410.520.590.190 1.130.160 1.560.100.480-.070 1.460-.600 1.670-1.170.210-.580.210-1.070.140-1.170-.060-.110-.220-.170-.470-.290Z" />
  </svg>
);

export const IconInstagram = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3.500" y="3.500" width="17" height="17" rx="4.500" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.200" cy="6.800" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconFacebook = ({ className }: P) => (
  <svg {...base} className={className} fill="currentColor">
    <path d="M13.500 21v-7.500h2.500l.400-3h-2.900V8.600c0-.870.250-1.460 1.500-1.460h1.500V4.460A20 20 0 0 0 14.300 4.350c-2.200 0-3.700 1.340-3.700 3.800v2.350H8v3h2.600V21Z" />
  </svg>
);

export const IconTripadvisor = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="7.500" cy="13.500" r="3.500" />
    <circle cx="16.500" cy="13.500" r="3.500" />
    <path d="M3 8.500h18M5.500 8.500C7.300 7 9.500 6.200 12 6.200s4.700.800 6.500 2.300M12 17l-1.300-2M12 17l1.300-2" />
  </svg>
);

export const IconPhone = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h3.500l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4 1.500V18a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

export const IconPin = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21Z" />
    <circle cx="12" cy="9.500" r="2.500" />
  </svg>
);

export const IconClock = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="12" r="8.500" />
    <path d="M12 7.500V12l3 2" />
  </svg>
);

export const IconMail = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5.500" width="18" height="13" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const IconGlobe = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="8.500" />
    <path d="M3.500 12h17M12 3.500c2.500 2.300 3.800 5.200 3.800 8.500s-1.300 6.200-3.800 8.500c-2.500-2.300-3.800-5.200-3.800-8.500S9.500 5.800 12 3.500Z" />
  </svg>
);

export const IconArrow = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconStar = ({ className }: P) => (
  <svg {...base} className={className} fill="currentColor">
    <path d="m12 3 2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.800Z" />
  </svg>
);

export const IconCheck = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12.500 4.500 4.500L19 7.500" />
  </svg>
);

/** Agave del logo, simplificado. */
export const AgaveMark = ({ className }: P) => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 64 44" className={className} fill="currentColor">
    <path d="M32 42C29.500 30 29.500 15 32 1c2.500 14 2.500 29 0 41Z" />
    <path d="M29 42C22 34 16.500 23 15 9c8 10 12.500 21 14 33Z" />
    <path d="M35 42c1.500-12 6-23 14-33-1.500 14-7 25-14 33Z" />
    <path d="M26.500 43C17 39 8 31.500 3 21c11 4.500 19 12 23.500 22Z" />
    <path d="M37.500 43C42 33 50 25.500 61 21c-5 10.500-14 18-23.500 22Z" />
  </svg>
);
