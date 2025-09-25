// src/components/clinic-presentation.tsx
'use client';

import Script from 'next/script';

export default function ClinicPresentation() {
  return (
    <section id="clinic-presentation" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-12">
            Conheça Nossa Clínica
          </h2>
        </div>
        <div className="max-w-4xl mx-auto">
          {/* Wistia Embed Scripts */}
          <Script src="https://fast.wistia.com/player.js" strategy="lazyOnload" />
          <Script src="https://fast.wistia.com/embed/wsgon2bsxu.js" strategy="lazyOnload" type="module" />
          
          {/* Inline styles for the player placeholder */}
          <style>
            {`
              wistia-player[media-id='wsgon2bsxu']:not(:defined) { 
                background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/wsgon2bsxu/swatch'); 
                display: block; 
                filter: blur(5px); 
                height: 100%;
                padding-top: 55.0%;
                width: 100%;
              }
            `}
          </style>

          {/* Wistia Player Element */}
          <div className="wistia_responsive_padding" style={{ padding: '55.0% 0 0 0', position: 'relative' }}>
            <div className="wistia_responsive_wrapper" style={{ height: '100%', left: 0, position: 'absolute', top: 0, width: '100%' }}>
                <wistia-player media-id="wsgon2bsxu" aspect="1.8181818181818181" style={{height: '100%', width: '100%'}}></wistia-player>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
