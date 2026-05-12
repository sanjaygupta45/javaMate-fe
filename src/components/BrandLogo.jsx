const BrandLogo = ({ size = 40, showText = true, textClassName = '' }) => {
  const iconSize = typeof size === 'number' ? `${size}px` : size;

  return (
    <div className="flex items-center gap-3">
      <img
        src="/logo.svg"
        alt="JavaMate logo"
        width={iconSize}
        height={iconSize}
        className="rounded-xl shadow-lg shadow-orange-500/25"
      />
      {showText && (
        <div className={textClassName || 'hidden sm:block'}>
          <h1 className="font-bold text-lg text-white">JavaMate</h1>
          <p className="text-xs text-slate-400">Your Java Learning Assistant</p>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
