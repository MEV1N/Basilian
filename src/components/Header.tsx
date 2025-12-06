import indiaFlag from '@/assets/india-flag.jpg';
import collegeEmblem from '@/assets/college-emblem.jpg';
import collegeLogo from '@/assets/college-logo.jpg';

const Header = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 p-4 md:p-6">
      <div className="flex justify-between items-start">
        {/* Left Logo - India Flag */}
        <div className="logo-container pulse-glow">
          <img 
            src={indiaFlag} 
            alt="India Flag" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Center Logo - College Emblem */}
        <div className="logo-container pulse-glow" style={{ animationDelay: '0.5s' }}>
          <img 
            src={collegeEmblem} 
            alt="Mar Baselios College Emblem" 
            className="w-full h-full object-contain bg-foreground/90 p-1"
          />
        </div>

        {/* Right Logo - College Logo */}
        <div className="logo-container pulse-glow" style={{ animationDelay: '1s' }}>
          <img 
            src={collegeLogo} 
            alt="Mar Baselios College Logo" 
            className="w-full h-full object-contain bg-foreground/90"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
