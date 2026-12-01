
'use client';

import Image from 'next/image';

const Hero = () => {
  return (
    <section id="home" className="relative h-[100svh] overflow-hidden">
      {/* Staattinen logo headerin yläpuolella */}
      <div
        className="absolute top-4 left-4 z-30 flex items-start pointer-events-none select-none"
      >
        <Image
          src="/images/optimized/logo.avif"
          alt="Nokian Tanssiasema"
          width={64}
          height={64}
          priority
          unoptimized
          className="h-10 w-10 md:h-16 md:w-16 max-w-[40vw] drop-shadow-lg opacity-90"
        />
      </div>

      {/* Hero Background */}
      <div
        className="absolute inset-0 w-full h-[120%]"
      >
        <Image
          src="/images/optimized/hero.avif"
          alt="Nokian Tanssiasema Hero"
          fill
          priority
          unoptimized
          quality={85}
          className="object-cover"
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
        />
        <div className="absolute inset-0 bg-neutral-inverse/50" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 flex items-center h-full px-8 sm:px-12 lg:px-16"
      >
        <div className="text-left max-w-2xl">
          <h1
            className="font-heading text-white mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 5rem)',
              fontWeight: '600',
              lineHeight: '0.9',
              letterSpacing: '-0.02em',
              textShadow: '2px 2px 4px rgba(0, 0, 0, 0.7)'
            }}
          >
            Jokainen askel kertoo 
            tarinan
          </h1>

          <p
            className="text-white mb-8 font-body"
            style={{ 
              fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              fontWeight: '300',
              lineHeight: '1.6',
              textShadow: '1px 1px 3px rgba(0, 0, 0, 0.6)',
              maxWidth: '700px'
            }}
          >
            Tule mukaan yhteisöön, jossa jokainen saa tanssia omalla tavallaan. Meillä opitaan yhdessä – lempeässä ilmapiirissä, jossa saa olla keskeneräinen ja kasvaa rauhassa. Olitpa vasta alussa tai jo pidemmällä, löydät paikkasi joukosta. Aloita oma tanssipolkusi silloin kun se sinulle sopii.
          </p>

          <a
            href="#tanssin-taikaa"
            className="mb-8 inline-flex items-center rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Tanssin taikaa - 16.1.2027, klo 13.00 ja 15.30
          </a>

          <div
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#schedule"
              className="btn btn_accent_solid btn_large"
            >
              Katso tuntitarjonta
            </a>
            <a
              href="#register"
              className="btn btn_light_outlined btn_large"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById('register');
                if (element) {
                  // Eri offset mobiilille ja desktopille
                  const isMobile = window.innerWidth < 768;
                  const headerOffset = isMobile ? 20 : 80; // Pienempi offset mobiilille
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                  window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                  });
                }
              }}
            >
              Ilmoittaudu tanssimaan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;