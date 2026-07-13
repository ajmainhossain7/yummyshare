import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'YummyShare – Authentication',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left decorative panel */}
      <div
        className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative flex-col justify-between p-12 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #9d4300 0%, #f97316 50%, #cea700 100%)' }}
      >
        {/* Decorative circles */}
        <div className="absolute top-[-80px] right-[-80px] w-72 h-72 rounded-full bg-white/10" />
        <div className="absolute bottom-[-60px] left-[-60px] w-96 h-96 rounded-full bg-white/10" />
        <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-white/5" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
            <span className="text-xl">🍴</span>
          </div>
          <span className="text-white font-bold text-2xl font-display">YummyShare</span>
        </div>

        {/* Center content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <h1 className="text-5xl font-bold text-white font-display leading-tight mb-4">
            Discover & Share<br />
            <span className="text-white/80">Culinary Wonders</span>
          </h1>
          <p className="text-white/80 text-lg max-w-md">
            Join thousands of food lovers sharing recipes from around the world. Your next favorite dish is just a click away.
          </p>

          {/* Stats */}
          <div className="flex gap-8 mt-10">
            {[
              { value: '10K+', label: 'Recipes' },
              { value: '5K+', label: 'Chefs' },
              { value: '50+', label: 'Cuisines' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/20">
          <p className="text-white/90 text-sm italic mb-3">
            &quot;YummyShare completely transformed my cooking. I discovered recipes I never imagined existed!&quot;
          </p>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center text-xs text-white font-bold">
              AJ
            </div>
            <div>
              <div className="text-white text-xs font-semibold">Ajmain Hossain</div>
              <div className="text-white/60 text-xs">Food Enthusiast</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-background">
        {children}
      </div>
    </div>
  );
}
