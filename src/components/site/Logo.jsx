export const Logo = () => (
  <span className="flex items-center gap-2.5">
    <svg viewBox="0 0 64 64" className="size-10 lg:size-11" aria-hidden="true">
      <rect x="1.25" y="1.25" width="61.5" height="61.5" rx="13" fill="#0d1f36" stroke="#17b3c6" strokeWidth="2.5" />
      <path d="M20.5 20.5a18 18 0 1 0 23 0" fill="none" stroke="#17b3c6" strokeWidth="5.5" />
      <path d="M35.5 9 22.5 31h8.2l-3.4 16L41 26.5h-8.4z" fill="#fff" />
    </svg>
    <span className="grid font-logo leading-none">
      <span className="text-[1.3rem] font-medium tracking-tight sm:text-[1.45rem]">
        My<span className="text-teal">Power</span>
      </span>
      <span className="mt-1 text-[0.6rem] font-medium tracking-[0.3em] sm:tracking-[0.36em]" aria-hidden="true">
        TECHNOLOGY
      </span>
    </span>
  </span>
);
