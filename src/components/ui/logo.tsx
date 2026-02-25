export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-gradient-to-br from-orange-500 to-orange-600 shadow-[0_0_20px_rgba(249,115,22,0.3)]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="text-[17px] font-semibold tracking-[-0.02em] text-neutral-100">MerchantPulse</span>
    </div>
  );
}