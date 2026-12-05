import { useEffect, useRef } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';

export const AD_UNITS = {
  // 4: Direct / Smart Link
  directLink: 'https://asiaso.org/4/79eb93186ef28256659cf6bf842d17ea',
  // 5: 300x250 Medium Rectangle
  banner300x250: {
    key: 'c1364a1e90eafb0f9d32390c54b302a1',
    src: 'https://brijmohan.org/22/c1364a1e90eafb0f9d32390c54b302a1',
    width: 300,
    height: 250,
  },
  // 6: 468x60 Banner
  banner468x60: {
    key: 'd0376d4d1c828ed74f8df4b0e0a6ef06',
    src: 'https://brijmohan.org/22/d0376d4d1c828ed74f8df4b0e0a6ef06',
    width: 468,
    height: 60,
  },
  // 7: 160x300 Skyscraper
  banner160x300: {
    key: '40e5dec4b6f6dd2c8e6925df826f9045',
    src: 'https://brijmohan.org/22/40e5dec4b6f6dd2c8e6925df826f9045',
    width: 160,
    height: 300,
  },
  // 8a: 160x600 Wide Skyscraper
  banner160x600: {
    key: 'b7635b27fdae520a74249672d1512e0b',
    src: 'https://brijmohan.org/22/b7635b27fdae520a74249672d1512e0b',
    width: 160,
    height: 600,
  },
  // 8b & 9: 320x50 Mobile Leaderboard
  banner320x50: {
    key: '39386ede4d8f13f98f8dbd1640dbdc10',
    src: 'https://brijmohan.org/22/39386ede4d8f13f98f8dbd1640dbdc10',
    width: 320,
    height: 50,
  },
  // 10: 728x90 Leaderboard
  banner728x90: {
    key: '580d3f758f58d51baadb131c19c45175',
    src: 'https://brijmohan.org/22/580d3f758f58d51baadb131c19c45175',
    width: 728,
    height: 90,
  },
} as const;

interface IframeBannerAdProps {
  adKey: string;
  src: string;
  width: number;
  height: number;
  slotId?: string;
  className?: string;
  showLabel?: boolean;
}

/**
 * Renders an `atOptions` ad banner inside an isolated srcDoc iframe so multiple
 * banners on the same page never overwrite each other's global `atOptions` object
 * and synchronous `document.write()` calls execute cleanly inside React.
 */
export const IframeBannerAd = ({
  adKey,
  src,
  width,
  height,
  slotId = 'default',
  className = '',
  showLabel = true,
}: IframeBannerAdProps) => {
  const srcDoc = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: ${width}px;
        height: ${height}px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script type="text/javascript">
      atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script type="text/javascript" data-cfasync="false" src="${src}"></script>
  </body>
</html>`;

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {showLabel && (
        <span className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5 font-medium">
          Advertisement
        </span>
      )}
      <div className="max-w-full overflow-x-auto flex items-center justify-center bg-slate-100/80 border border-slate-200 rounded-lg p-1.5">
        <iframe
          title={`ad-${adKey}-${slotId}`}
          srcDoc={srcDoc}
          width={width}
          height={height}
          scrolling="no"
          frameBorder={0}
          className="border-0 block shrink-0"
        />
      </div>
    </div>
  );
};

/**
 * Ad Unit 2: Native Banner targeting #container-a4dd73e47405969e02c0cc487f436c1b
 */
export const NativeBannerAd = ({ className = '' }: { className?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scriptId = 'ad-native-a4dd73e47405969e02c0cc487f436c1b';
    if (document.getElementById(scriptId)) return;

    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://brijmohan.org/21/a4dd73e47405969e02c0cc487f436c1b';

    const container = containerRef.current;
    if (container && container.parentElement) {
      container.parentElement.insertBefore(script, container);
    } else {
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className={`w-full bg-slate-100/70 border border-slate-200 rounded-xl p-4 ${className}`}>
      <div className="text-[10px] uppercase tracking-wider text-slate-400 text-center mb-2 font-medium">
        Sponsored Content
      </div>
      <div
        ref={containerRef}
        id="container-a4dd73e47405969e02c0cc487f436c1b"
        className="min-h-[100px] w-full flex items-center justify-center"
      />
    </div>
  );
};

/**
 * Ad Unit 4: Direct / Smart Link Sponsored Offer Card
 */
export const DirectLinkOffer = ({
  compact = false,
  className = '',
}: {
  compact?: boolean;
  className?: string;
}) => (
  <a
    href={AD_UNITS.directLink}
    target="_blank"
    rel="noopener noreferrer sponsored"
    className={`group block w-full bg-gradient-to-r from-teal-50 via-white to-slate-50 border border-teal-200/80 hover:border-teal-400 rounded-xl transition-all shadow-sm hover:shadow-md ${
      compact ? 'p-4' : 'px-6 py-4'
    } ${className}`}
  >
    <div className={`flex ${compact ? 'flex-col gap-3' : 'flex-col sm:flex-row items-center justify-between gap-4'}`}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-teal-600/10 text-teal-600 flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-teal-700">
            Sponsored Partner Offer
          </span>
          <p className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
            Compare Exclusive Insurance & Financial Deals Today
          </p>
        </div>
      </div>
      <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-teal-600 text-white text-xs font-semibold group-hover:bg-teal-700 transition-colors shrink-0">
        View Offer <ExternalLink className="w-3.5 h-3.5" />
      </span>
    </div>
  </a>
);
