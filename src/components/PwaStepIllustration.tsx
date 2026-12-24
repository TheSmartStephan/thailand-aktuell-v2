import type { PwaPlatform } from '../data/pwaInstallGuide';

interface PwaStepIllustrationProps {
  platform: PwaPlatform;
  stepIndex: 0 | 1 | 2;
  callout: string;
  logoHref?: string;
}

function truncateCallout(label: string, maxLen: number = 20): string {
  const clean = label.trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}…` : clean;
}

export function PwaStepIllustration({
  platform,
  stepIndex,
  callout,
  logoHref = '/img/logo-emblem.png',
}: PwaStepIllustrationProps) {
  const text = truncateCallout(callout);
  const clipId = `ta-react-pwa-clip-${platform}-${stepIndex}`;

  return (
    <svg
      viewBox="0 0 280 156"
      width={280}
      height={156}
      role="img"
      aria-hidden="true"
      className="block w-full h-auto"
    >
      <rect x="0.5" y="0.5" width="279" height="155" fill="#F4F0E6" stroke="#CBC4B6" strokeWidth="1" />

      {platform === 'ios' && stepIndex === 0 && (
        <>
          <rect x="66" y="10" width="148" height="136" rx="18" fill="#FAF8F3" stroke="#161412" strokeWidth="2" />
          <rect x="116" y="16" width="48" height="5" rx="2.5" fill="#161412" />
          <rect x="76" y="28" width="128" height="18" rx="4" fill="#EFECE3" stroke="#CBC4B6" />
          <text x="140" y="40" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="9" fill="#524B42">
            trindo.de
          </text>
          <rect x="82" y="54" width="116" height="8" fill="#161412" opacity="0.85" />
          <rect x="82" y="66" width="84" height="4" fill="#8B1E24" opacity="0.7" />
          <rect x="82" y="76" width="54" height="24" fill="#E6DFD1" stroke="#CBC4B6" />
          <rect x="142" y="76" width="56" height="5" fill="#ADA596" />
          <rect x="142" y="85" width="48" height="4" fill="#CBC4B6" />
          <rect x="142" y="93" width="52" height="4" fill="#CBC4B6" />
          <line x1="74" y1="109" x2="206" y2="109" stroke="#CBC4B6" strokeWidth="1" />
          <rect x="74" y="110" width="132" height="28" fill="#EFECE3" />
          <path d="M90 124 L85 124 M88 120 L84 124 L88 128" stroke="#7A7267" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M108 120 L112 124 L108 128" stroke="#7A7267" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="184" y="119" width="11" height="10" rx="1.5" fill="none" stroke="#7A7267" strokeWidth="1.4" />
          <circle cx="140" cy="124" r="14" fill="#8B1E24" opacity="0.14" />
          <circle cx="140" cy="124" r="11" fill="#8B1E24" />
          <rect x="135" y="122" width="10" height="8" rx="1.5" fill="none" stroke="#F8F5EE" strokeWidth="1.5" />
          <path d="M140 125 L140 116 M137 119 L140 116 L143 119" stroke="#F8F5EE" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="178" y="88" width="84" height="20" rx="3" fill="#8B1E24" />
          <text x="220" y="101" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="9.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <path d="M178 100 L154 117" stroke="#8B1E24" strokeWidth="1.8" fill="none" />
        </>
      )}

      {platform === 'ios' && stepIndex === 1 && (
        <>
          <defs>
            <clipPath id={clipId}>
              <rect x="76" y="20" width="22" height="22" rx="5" />
            </clipPath>
          </defs>
          <rect x="52" y="10" width="176" height="136" rx="12" fill="#FAF8F3" stroke="#161412" strokeWidth="2" />
          <rect x="66" y="18" width="148" height="28" rx="5" fill="#EFECE3" stroke="#D6D0C4" />
          <image href={logoHref} x="76" y="20" width="22" height="22" clipPath={`url(#${clipId})`} />
          <text x="104" y="30" fontFamily="system-ui,sans-serif" fontSize="8.5" fontWeight="700" fill="#161412">
            THAILAND AKTUELL
          </text>
          <text x="104" y="40" fontFamily="ui-monospace,monospace" fontSize="7.5" fill="#6E665B">
            trindo.de
          </text>
          <rect x="66" y="54" width="148" height="20" rx="4" fill="#EFECE3" />
          <rect x="76" y="62" width="76" height="4" rx="2" fill="#ADA596" />
          <rect x="64" y="80" width="152" height="30" rx="5" fill="#8B1E24" />
          <rect x="73" y="87" width="16" height="16" rx="3.5" fill="none" stroke="#F8F5EE" strokeWidth="1.6" />
          <path d="M81 91 V99 M77 95 H85" stroke="#F8F5EE" strokeWidth="1.6" strokeLinecap="round" />
          <text x="96" y="98.5" fontFamily="system-ui,sans-serif" fontSize="10" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <rect x="66" y="116" width="148" height="20" rx="4" fill="#EFECE3" />
          <rect x="76" y="124" width="90" height="4" rx="2" fill="#ADA596" />
        </>
      )}

      {platform === 'ios' && stepIndex === 2 && (
        <>
          <defs>
            <clipPath id={clipId}>
              <rect x="94" y="46" width="38" height="38" rx="9" />
            </clipPath>
          </defs>
          <rect x="66" y="10" width="148" height="136" rx="18" fill="#1E2530" stroke="#161412" strokeWidth="2" />
          <rect x="116" y="16" width="48" height="5" rx="2.5" fill="#0B0E14" />
          <rect x="146" y="24" width="58" height="16" rx="3" fill="#8B1E24" />
          <text x="175" y="35" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="8.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <rect x="92" y="44" width="42" height="42" rx="10" fill="none" stroke="#E8C76A" strokeWidth="2" />
          <image href={logoHref} x="94" y="46" width="38" height="38" clipPath={`url(#${clipId})`} />
          <text x="113" y="95" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="7.5" fontWeight="700" fill="#FAF8F3">
            TH Aktuell
          </text>
          <rect x="150" y="46" width="38" height="38" rx="9" fill="#323B4B" />
          <rect x="94" y="106" width="38" height="24" rx="7" fill="#323B4B" />
          <rect x="150" y="106" width="38" height="24" rx="7" fill="#323B4B" />
        </>
      )}

      {platform === 'android' && stepIndex === 0 && (
        <>
          <rect x="56" y="10" width="168" height="136" rx="16" fill="#FAF8F3" stroke="#161412" strokeWidth="2" />
          <rect x="64" y="20" width="152" height="28" rx="5" fill="#EFECE3" stroke="#CBC4B6" />
          <rect x="72" y="26" width="106" height="16" rx="8" fill="#FAF8F3" stroke="#CBC4B6" />
          <text x="125" y="37" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="8.5" fill="#524B42">
            https://trindo.de
          </text>
          <circle cx="198" cy="34" r="12" fill="#8B1E24" />
          <circle cx="198" cy="29.5" r="1.6" fill="#F8F5EE" />
          <circle cx="198" cy="34" r="1.6" fill="#F8F5EE" />
          <circle cx="198" cy="38.5" r="1.6" fill="#F8F5EE" />
          <rect x="72" y="60" width="136" height="10" fill="#161412" opacity="0.85" />
          <rect x="72" y="75" width="90" height="4" fill="#8B1E24" opacity="0.7" />
          <rect x="72" y="88" width="136" height="44" fill="#EFECE3" stroke="#D6D0C4" />
          <rect x="148" y="56" width="76" height="20" rx="3" fill="#8B1E24" />
          <text x="186" y="69" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="9.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <path d="M198 56 L198 46" stroke="#8B1E24" strokeWidth="1.8" />
        </>
      )}

      {platform === 'android' && stepIndex === 1 && (
        <>
          <rect x="56" y="10" width="168" height="136" rx="16" fill="#FAF8F3" stroke="#161412" strokeWidth="2" />
          <rect x="64" y="20" width="152" height="22" rx="4" fill="#EFECE3" />
          <rect x="96" y="24" width="116" height="108" rx="6" fill="#FFFFFF" stroke="#161412" strokeWidth="1.5" />
          <rect x="106" y="34" width="66" height="5" rx="2" fill="#CBC4B6" />
          <rect x="106" y="48" width="80" height="5" rx="2" fill="#CBC4B6" />
          <rect x="101" y="62" width="106" height="28" rx="4" fill="#8B1E24" />
          <path d="M111 71 V80 M108 77 L111 80 L114 77 M107 82 H115" stroke="#F8F5EE" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="122" y="79" fontFamily="system-ui,sans-serif" fontSize="9.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <rect x="106" y="99" width="72" height="5" rx="2" fill="#CBC4B6" />
          <rect x="106" y="113" width="58" height="5" rx="2" fill="#CBC4B6" />
        </>
      )}

      {platform === 'android' && stepIndex === 2 && (
        <>
          <defs>
            <clipPath id={clipId}>
              <rect x="62" y="54" width="38" height="38" rx="9" />
            </clipPath>
          </defs>
          <rect x="40" y="24" width="200" height="108" rx="10" fill="#FFFFFF" stroke="#161412" strokeWidth="2" />
          <text x="62" y="44" fontFamily="system-ui,sans-serif" fontSize="9" fontWeight="700" fill="#6E665B" letterSpacing="0.8">
            PWA · ANDROID
          </text>
          <image href={logoHref} x="62" y="54" width="38" height="38" clipPath={`url(#${clipId})`} />
          <text x="110" y="68" fontFamily="Georgia,serif" fontSize="11.5" fontWeight="700" fill="#161412">
            THAILAND AKTUELL
          </text>
          <text x="110" y="82" fontFamily="ui-monospace,monospace" fontSize="8.5" fill="#524B42">
            trindo.de
          </text>
          <rect x="148" y="98" width="78" height="24" rx="4" fill="#8B1E24" />
          <text x="187" y="113.5" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="9.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <rect x="106" y="98" width="36" height="24" rx="4" fill="#EFECE3" stroke="#CBC4B6" />
          <line x1="115" y1="110" x2="133" y2="110" stroke="#7A7267" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {platform === 'windows' && stepIndex === 0 && (
        <>
          <rect x="18" y="16" width="244" height="124" rx="6" fill="#FAF8F3" stroke="#161412" strokeWidth="2" />
          <rect x="19" y="17" width="242" height="22" rx="4" fill="#EFECE3" />
          <rect x="26" y="22" width="70" height="14" rx="3" fill="#FAF8F3" stroke="#CBC4B6" />
          <text x="61" y="32" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="7.5" fontWeight="700" fill="#161412">
            THAILAND AKTUELL
          </text>
          <rect x="26" y="44" width="228" height="24" rx="12" fill="#FFFFFF" stroke="#CBC4B6" />
          <text x="42" y="59" fontFamily="ui-monospace,monospace" fontSize="9" fill="#524B42">
            https://trindo.de
          </text>
          <circle cx="222" cy="56" r="11" fill="#8B1E24" />
          <rect x="216" y="51" width="12" height="8" rx="1" fill="none" stroke="#F8F5EE" strokeWidth="1.4" />
          <path d="M222 53 V58 M220 56 L222 58 L224 56 M219 61 H225" stroke="#F8F5EE" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <rect x="30" y="82" width="110" height="10" fill="#161412" opacity="0.85" />
          <rect x="30" y="98" width="90" height="5" fill="#ADA596" />
          <rect x="30" y="108" width="104" height="5" fill="#CBC4B6" />
          <rect x="160" y="82" width="88" height="22" rx="3" fill="#8B1E24" />
          <text x="204" y="96" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="9.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <path d="M214 82 L221 68" stroke="#8B1E24" strokeWidth="1.8" />
        </>
      )}

      {platform === 'windows' && stepIndex === 1 && (
        <>
          <defs>
            <clipPath id={clipId}>
              <rect x="60" y="50" width="38" height="38" rx="8" />
            </clipPath>
          </defs>
          <rect x="18" y="14" width="244" height="128" rx="6" fill="#EFECE3" stroke="#161412" strokeWidth="1.6" />
          <rect x="44" y="34" width="192" height="94" rx="6" fill="#FFFFFF" stroke="#161412" strokeWidth="2" />
          <image href={logoHref} x="60" y="50" width="38" height="38" clipPath={`url(#${clipId})`} />
          <text x="108" y="64" fontFamily="Georgia,serif" fontSize="11" fontWeight="700" fill="#161412">
            THAILAND AKTUELL
          </text>
          <text x="108" y="78" fontFamily="ui-monospace,monospace" fontSize="8.5" fill="#524B42">
            trindo.de
          </text>
          <rect x="142" y="95" width="80" height="22" rx="3" fill="#8B1E24" />
          <text x="182" y="109" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="9.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <rect x="98" y="95" width="38" height="22" rx="3" fill="#EFECE3" stroke="#CBC4B6" />
        </>
      )}

      {platform === 'windows' && stepIndex === 2 && (
        <>
          <defs>
            <clipPath id={clipId}>
              <rect x="128" y="114" width="24" height="24" rx="5" />
            </clipPath>
          </defs>
          <rect x="18" y="12" width="244" height="132" rx="6" fill="#212A38" stroke="#161412" strokeWidth="2" />
          <rect x="36" y="22" width="208" height="78" rx="4" fill="#FAF8F3" stroke="#161412" strokeWidth="1.4" />
          <rect x="37" y="23" width="206" height="16" fill="#161412" />
          <text x="48" y="34" fontFamily="Georgia,serif" fontSize="8.5" fontWeight="700" fill="#F8F5EE">
            THAILAND AKTUELL
          </text>
          <rect x="48" y="48" width="96" height="7" fill="#161412" opacity="0.8" />
          <rect x="48" y="60" width="180" height="4" fill="#CBC4B6" />
          <rect x="48" y="69" width="150" height="4" fill="#CBC4B6" />
          <rect x="48" y="78" width="166" height="4" fill="#CBC4B6" />
          <rect x="19" y="110" width="242" height="33" fill="#151922" />
          <rect x="92" y="117" width="18" height="18" rx="3" fill="#3B4960" />
          <rect x="125" y="111" width="30" height="30" rx="6" fill="none" stroke="#E8C76A" strokeWidth="2" />
          <image href={logoHref} x="128" y="114" width="24" height="24" clipPath={`url(#${clipId})`} />
          <rect x="168" y="117" width="18" height="18" rx="3" fill="#3B4960" />
          <rect x="168" y="88" width="76" height="18" rx="3" fill="#8B1E24" />
          <text x="206" y="100" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="8.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
        </>
      )}

      {platform === 'mac' && stepIndex === 0 && (
        <>
          <rect x="18" y="14" width="244" height="128" rx="8" fill="#FAF8F3" stroke="#161412" strokeWidth="2" />
          <rect x="19" y="15" width="242" height="26" rx="6" fill="#EFECE3" />
          <circle cx="33" cy="28" r="3.5" fill="#D9534F" />
          <circle cx="44" cy="28" r="3.5" fill="#E6B84C" />
          <circle cx="55" cy="28" r="3.5" fill="#4BA35A" />
          <rect x="78" y="20" width="120" height="16" rx="4" fill="#FFFFFF" stroke="#CBC4B6" />
          <text x="138" y="31" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="8.5" fill="#524B42">
            trindo.de
          </text>
          <circle cx="222" cy="28" r="11" fill="#8B1E24" />
          <rect x="217" y="26" width="10" height="7" rx="1.2" fill="none" stroke="#F8F5EE" strokeWidth="1.4" />
          <path d="M222 29 V21 M219.5 23.5 L222 21 L224.5 23.5" stroke="#F8F5EE" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="32" y="56" width="112" height="10" fill="#161412" opacity="0.85" />
          <rect x="32" y="72" width="84" height="4" fill="#8B1E24" opacity="0.7" />
          <rect x="32" y="84" width="120" height="42" fill="#EFECE3" stroke="#D6D0C4" />
          <rect x="158" y="58" width="92" height="22" rx="3" fill="#8B1E24" />
          <text x="204" y="72" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="9" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <path d="M214 58 L221 40" stroke="#8B1E24" strokeWidth="1.8" />
        </>
      )}

      {platform === 'mac' && stepIndex === 1 && (
        <>
          <rect x="18" y="14" width="244" height="128" rx="8" fill="#EFECE3" stroke="#161412" strokeWidth="1.8" />
          <rect x="19" y="15" width="242" height="20" fill="#FAF8F3" />
          <circle cx="31" cy="25" r="3" fill="#D9534F" />
          <circle cx="41" cy="25" r="3" fill="#E6B84C" />
          <circle cx="51" cy="25" r="3" fill="#4BA35A" />
          <rect x="58" y="34" width="164" height="96" rx="6" fill="#FFFFFF" stroke="#161412" strokeWidth="1.6" />
          <rect x="70" y="45" width="82" height="5" rx="2" fill="#CBC4B6" />
          <rect x="70" y="58" width="98" height="5" rx="2" fill="#CBC4B6" />
          <rect x="65" y="71" width="150" height="28" rx="4" fill="#8B1E24" />
          <rect x="74" y="78" width="14" height="14" rx="3" fill="none" stroke="#F8F5EE" strokeWidth="1.5" />
          <line x1="77" y1="89" x2="85" y2="89" stroke="#F8F5EE" strokeWidth="1.8" />
          <text x="95" y="88.5" fontFamily="system-ui,sans-serif" fontSize="9.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
          <rect x="70" y="109" width="76" height="5" rx="2" fill="#CBC4B6" />
        </>
      )}

      {platform === 'mac' && stepIndex === 2 && (
        <>
          <defs>
            <clipPath id={clipId}>
              <rect x="124" y="104" width="32" height="32" rx="7" />
            </clipPath>
          </defs>
          <rect x="18" y="12" width="244" height="132" rx="8" fill="#1D2636" stroke="#161412" strokeWidth="2" />
          <rect x="44" y="22" width="192" height="62" rx="5" fill="#FAF8F3" stroke="#161412" strokeWidth="1.4" />
          <text x="140" y="42" textAnchor="middle" fontFamily="Georgia,serif" fontSize="11" fontWeight="700" fill="#161412">
            THAILAND AKTUELL
          </text>
          <rect x="64" y="52" width="152" height="4" fill="#CBC4B6" />
          <rect x="78" y="62" width="124" height="4" fill="#CBC4B6" />
          <rect x="48" y="98" width="184" height="42" rx="12" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <rect x="60" y="107" width="24" height="24" rx="6" fill="#3B4960" />
          <rect x="92" y="107" width="24" height="24" rx="6" fill="#4C5A73" />
          <rect x="121" y="101" width="38" height="38" rx="9" fill="none" stroke="#E8C76A" strokeWidth="2" />
          <image href={logoHref} x="124" y="104" width="32" height="32" clipPath={`url(#${clipId})`} />
          <circle cx="140" cy="138" r="2" fill="#FAF8F3" />
          <rect x="164" y="107" width="24" height="24" rx="6" fill="#4C5A73" />
          <rect x="196" y="107" width="24" height="24" rx="6" fill="#3B4960" />
          <rect x="95" y="75" width="90" height="17" rx="3" fill="#8B1E24" />
          <text x="140" y="86.5" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="8.5" fontWeight="700" fill="#F8F5EE">
            {text}
          </text>
        </>
      )}
    </svg>
  );
}
