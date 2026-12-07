import "./site.css";

/** Sin rastro mark: a fingerprint whose ridges break into dots and vanish.
 *  Strokes draw themselves on load (CSS), currentColor so it inherits the nav. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="96 96 832 832" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round">
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 0 }} d="M128 663V510C128 297 297 123 508 123C551 123 592 129 631 141" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 1 }} d="M184 743C190 710 186 664 186 622V510C186 330 330 182 508 182C584 182 654 208 709 252" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 2 }} d="M223 803C247 765 245 727 245 680V510C245 363 362 241 508 241C599 241 678 287 726 356" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 3 }} d="M270 850C306 805 304 752 304 700V510C304 395 394 300 508 300C588 300 657 347 690 415" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 4 }} d="M325 882C369 828 363 759 363 706V510C363 428 427 359 508 359C580 359 641 414 651 484" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 5 }} d="M389 900C426 837 422 775 422 710V510C422 460 459 418 508 418C555 418 591 454 596 501C601 550 620 606 636 652" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 6 }} d="M476 866V510C476 491 489 477 508 477C526 477 539 491 539 510V613C539 663 539 714 551 760" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 7 }} d="M676 157L728 181" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 8 }} d="M771 201L799 217" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 9 }} d="M844 242L849 245" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 10 }} d="M747 282L768 301" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 11 }} d="M806 333L817 343" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 12 }} d="M771 422L781 433" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 13 }} d="M703 446L713 467" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 14 }} d="M731 509L740 520" />
        <path className="sr-ridge" pathLength={1} style={{ ["--i" as string]: 15 }} d="M662 545L674 570" />
        <circle cx="897" cy="270" r="13"  fill="currentColor" stroke="none" className="sr-dot" />
        <circle cx="856" cy="375" r="12"  fill="currentColor" stroke="none" className="sr-dot" />
        <circle cx="811" cy="469" r="12"  fill="currentColor" stroke="none" className="sr-dot" />
        <circle cx="768" cy="558" r="12"  fill="currentColor" stroke="none" className="sr-dot" />
        <circle cx="699" cy="610" r="13"  fill="currentColor" stroke="none" className="sr-dot" />
        <circle cx="718" cy="647" r="12"  fill="currentColor" stroke="none" className="sr-dot" />
        <circle cx="658" cy="697" r="13"  fill="currentColor" stroke="none" className="sr-dot" />
        <circle cx="564" cy="806" r="12"  fill="currentColor" stroke="none" className="sr-dot" />
      </g>
    </svg>
  );
}
