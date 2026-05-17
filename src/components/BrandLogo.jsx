const APP_NAME = 'JavaMate';

const BrandLogo = ({ size = 40, showText = true, textClassName = '' }) => {
  const iconSize = typeof size === 'number' ? `${size}px` : size;

  return (
    <a
      href="/"
      className="flex items-center gap-3"
      aria-label={`${APP_NAME} home page`}
    >
      <img
        src="/logo.svg"
        alt={`${APP_NAME} logo`}
        width={iconSize}
        height={iconSize}
        className="rounded-xl shadow-lg shadow-orange-500/25"
      />
      {showText && (
        <div className={textClassName || 'hidden sm:block'}>
          <h1 className="font-bold text-lg text-white">{APP_NAME}</h1>
          <p className="text-xs text-slate-400">Your Java Learning Assistant</p>
        </div>
      )}
    </a>
  );
};

export default BrandLogo;
