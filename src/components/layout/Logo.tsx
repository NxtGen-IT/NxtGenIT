import styles from './Logo.module.css';

/**
 * Wordmark: two open lime arcs suggesting a broken infinity loop, with a
 * gradient arrow rising through the gaps — continuity paired with forward
 * motion.
 *
 * Drawn as inline SVG rather than an image file so it stays crisp at any DPR,
 * adds no extra request, and can pick up the brand tokens directly. The arrow
 * gradient runs bottom-left to top-right along the shaft, in user space so the
 * shaft and head share one continuous ramp.
 */
export function Logo() {
  return (
    <span className={styles.logo}>
      <svg
        className={styles.mark}
        viewBox="0 0 512 512"
        width="26"
        height="26"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="ngit-loop" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--lime-400)" />
            <stop offset="100%" stopColor="var(--lime-300)" />
          </linearGradient>
          <linearGradient
            id="ngit-arrow"
            gradientUnits="userSpaceOnUse"
            x1="130"
            y1="382"
            x2="436"
            y2="76"
          >
            <stop offset="0%" stopColor="var(--blue-500)" />
            <stop offset="45%" stopColor="var(--blue-300)" />
            <stop offset="72%" stopColor="var(--cyan-400)" />
            <stop offset="100%" stopColor="var(--lime-300)" />
          </linearGradient>
        </defs>

        {/* The loop. Two open arcs, gapped where the arrow enters and exits. */}
        <path
          d="M214 204A75 75 0 1 0 117 315"
          fill="none"
          stroke="url(#ngit-loop)"
          strokeWidth="45"
          strokeLinecap="round"
        />
        <path
          d="M295 313A75 75 0 1 0 416 225"
          fill="none"
          stroke="url(#ngit-loop)"
          strokeWidth="45"
          strokeLinecap="round"
        />

        {/*
          The arrow crosses the loop on the diagonal. The over/under crossing
          is done with surface-coloured "knockout" shapes rather than a mask:
          a wide `--ink-1000` shaft and an outlined head are laid down first,
          and the gradient shaft and head are drawn on top of them.
        */}
        <g className={styles.arrow}>
          <path d="M130 382L352 160" fill="none" stroke="var(--ink-1000)" strokeWidth="72" strokeLinecap="round" />
          <path d="M436 76L384 192L320 128Z" fill="var(--ink-1000)" stroke="var(--ink-1000)" strokeWidth="26" strokeLinejoin="round" />
          <path
            d="M130 382L352 160"
            fill="none"
            stroke="url(#ngit-arrow)"
            strokeWidth="44"
            strokeLinecap="round"
          />
          <path d="M436 76L384 192L320 128Z" fill="url(#ngit-arrow)" />
        </g>
      </svg>
      <span className={styles.wordmark}>NxtGenIT</span>
    </span>
  );
}
