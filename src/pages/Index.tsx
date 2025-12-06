import Header from '@/components/Header';
import VideoBackground from '@/components/VideoBackground';
import CountdownTimer from '@/components/CountdownTimer';

const Index = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-background">
      <VideoBackground />
      
      {/* Main Content */}
      <main className="relative z-10 h-full flex flex-col items-center justify-center px-4 pt-24">
      

        {/* Rocket Name */}
        <h1 className="rocket-title text-4xl md:text-6xl lg:text-7xl text-slate-300 mb-2 md:mb-4 text-center">
          BASILIAN 01
        </h1>

        {/* Subtitle */}
        <p className="text-slate-300 text-sm md:text-lg lg:text-xl mb-8 md:mb-12 text-center max-w-2xl font-body tracking-wide">
          Mar Baselios Christian College of Engineering & Technology
          <br />
          <span className="text-slate-400">Peermade, Idukki</span>
        </p>

        {/* Rocket Video */}
        <div className="mb-2 md:mb-3 w-full max-w-4xl px-4">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto rounded-lg"
          >
            <source src="/videos/rocket_v1.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Countdown Timer */}
        <div className="mb-4 md:mb-6">
          <CountdownTimer />
        </div>

        {/* Launch Info */}
        <div className="text-center">
          <p className="text-slate-400 text-xs md:text-sm uppercase tracking-[0.3em] font-display mb-2">
            T-Minus to Launch
          </p>
          <p className="text-slate-300 text-sm md:text-base font-body">
            December 18, 2025 • 10:30 AM IST
          </p>
        </div>

        {/* Decorative Elements */}
      
      </main>
    </div>
  );
};

export default Index;
