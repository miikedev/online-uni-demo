export default function ReadOnlyBanner() {
  return (
    <div class="mb-[22px] rounded-[10px] border-[1.5px] border-blue bg-blue-tint p-[14px_18px]">
      <div class="flex items-center gap-[10px]">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-[17px] w-[17px] shrink-0 text-blue">
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 018 0v3" />
        </svg>
        <span class="text-[13px] font-semibold text-blue">
          View only — this application is locked and can no longer be edited.
        </span>
      </div>
    </div>
  );
}
