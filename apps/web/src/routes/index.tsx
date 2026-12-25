import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';

import heroImg from '@/assets/hero.png';
import reactLogo from '@/assets/react.svg';
import viteLogo from '@/assets/vite.svg';

export const Route = createFileRoute('/')({
  component: HomePage,
});

const ticksClass =
  "relative w-full before:absolute before:top-[-4.5px] before:left-0 before:border-[5px] before:border-transparent before:border-l-border before:content-[''] after:absolute after:top-[-4.5px] after:right-0 after:border-[5px] after:border-transparent after:border-r-border after:content-['']";

const actionLinkClass =
  'box-border flex w-full items-center justify-center gap-2 rounded-[6px] bg-muted/50 px-3 py-1.5 text-[16px] text-foreground no-underline transition-shadow duration-300 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] min-[1025px]:w-auto min-[1025px]:justify-start dark:hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.4),0_4px_6px_-2px_rgba(0,0,0,0.25)]';

const codeClass =
  'inline-flex rounded-[4px] bg-muted px-2 py-1 font-mono text-[15px] leading-[135%] text-foreground';

function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-svh w-full bg-background text-[16px] leading-[145%] tracking-[0.18px] text-muted-foreground antialiased [font-synthesis:none] [text-rendering:optimizeLegibility] min-[1025px]:text-[18px]">
      <div className="mx-auto box-border flex min-h-svh w-[1126px] max-w-full flex-col border-x border-border text-center">
        <section className="flex grow flex-col items-center justify-center gap-[18px] px-5 pt-8 pb-6 min-[1025px]:gap-[25px] min-[1025px]:p-0">
          <div className="relative">
            <img
              src={heroImg}
              className="relative z-0 mx-auto w-[170px]"
              width="170"
              height="179"
              alt=""
            />
            <img
              src={reactLogo}
              className="absolute inset-x-0 top-[34px] z-[1] mx-auto h-[28px] [transform:perspective(2000px)_rotateZ(300deg)_rotateX(44deg)_rotateY(39deg)_scale(1.4)]"
              alt="React logo"
            />
            <img
              src={viteLogo}
              className="absolute inset-x-0 top-[107px] z-0 mx-auto h-[26px] w-auto [transform:perspective(2000px)_rotateZ(300deg)_rotateX(40deg)_rotateY(39deg)_scale(0.8)]"
              alt="Vite logo"
            />
          </div>
          <div>
            <h1 className="my-5 text-[36px] font-medium tracking-[-1.68px] text-foreground min-[1025px]:my-8 min-[1025px]:text-[56px]">
              Get started
            </h1>
            <p className="m-0">
              Edit <code className={codeClass}>src/routes/index.tsx</code> and save to test{' '}
              <code className={codeClass}>HMR</code>
            </p>
          </div>
          <button
            type="button"
            className="mb-6 inline-flex cursor-pointer rounded-[5px] border-2 border-transparent bg-[rgba(170,59,255,0.1)] px-[10px] py-[5px] font-mono text-[16px] text-[#aa3bff] transition-[border-color] duration-300 hover:border-[rgba(170,59,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff] dark:bg-[rgba(192,132,252,0.15)] dark:text-[#c084fc] dark:hover:border-[rgba(192,132,252,0.5)] dark:focus-visible:outline-[#c084fc]"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
        </section>

        <div className={ticksClass} />

        <section className="flex flex-col border-t border-border text-center min-[1025px]:flex-row min-[1025px]:text-left">
          <div className="flex-1 border-b border-border px-5 py-6 min-[1025px]:border-r min-[1025px]:border-b-0 min-[1025px]:p-8">
            <svg
              className="mx-auto mb-4 size-[22px] min-[1025px]:mx-0"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#documentation-icon" />
            </svg>
            <h2 className="mt-0 mb-2 text-[20px] leading-[118%] font-medium tracking-[-0.24px] text-foreground min-[1025px]:text-[24px]">
              Documentation
            </h2>
            <p className="m-0">Your questions, answered</p>
            <ul className="mt-5 flex list-none flex-wrap justify-center gap-2 p-0 min-[1025px]:mt-8 min-[1025px]:flex-nowrap min-[1025px]:justify-start">
              <li className="flex-[1_1_calc(50%-8px)] min-[1025px]:flex-none">
                <a
                  href="https://vite.dev/"
                  target="_blank"
                  rel="noreferrer"
                  className={actionLinkClass}
                >
                  <img className="h-[18px] w-auto" src={viteLogo} alt="" />
                  Explore Vite
                </a>
              </li>
              <li className="flex-[1_1_calc(50%-8px)] min-[1025px]:flex-none">
                <a
                  href="https://react.dev/"
                  target="_blank"
                  rel="noreferrer"
                  className={actionLinkClass}
                >
                  <img className="size-[18px]" src={reactLogo} alt="" />
                  Learn more
                </a>
              </li>
            </ul>
          </div>
          <div className="flex-1 px-5 py-6 min-[1025px]:p-8">
            <svg
              className="mx-auto mb-4 size-[22px] min-[1025px]:mx-0"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#social-icon" />
            </svg>
            <h2 className="mt-0 mb-2 text-[20px] leading-[118%] font-medium tracking-[-0.24px] text-foreground min-[1025px]:text-[24px]">
              Connect with us
            </h2>
            <p className="m-0">Join the Vite community</p>
            <ul className="mt-5 flex list-none flex-wrap justify-center gap-2 p-0 min-[1025px]:mt-8 min-[1025px]:flex-nowrap min-[1025px]:justify-start">
              <li className="flex-[1_1_calc(50%-8px)] min-[1025px]:flex-none">
                <a
                  href="https://github.com/vitejs/vite"
                  target="_blank"
                  rel="noreferrer"
                  className={actionLinkClass}
                >
                  <svg
                    className="size-[18px] dark:brightness-200 dark:invert"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#github-icon" />
                  </svg>
                  GitHub
                </a>
              </li>
              <li className="flex-[1_1_calc(50%-8px)] min-[1025px]:flex-none">
                <a
                  href="https://chat.vite.dev/"
                  target="_blank"
                  rel="noreferrer"
                  className={actionLinkClass}
                >
                  <svg
                    className="size-[18px] dark:brightness-200 dark:invert"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#discord-icon" />
                  </svg>
                  Discord
                </a>
              </li>
              <li className="flex-[1_1_calc(50%-8px)] min-[1025px]:flex-none">
                <a
                  href="https://x.com/vite_js"
                  target="_blank"
                  rel="noreferrer"
                  className={actionLinkClass}
                >
                  <svg
                    className="size-[18px] dark:brightness-200 dark:invert"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#x-icon" />
                  </svg>
                  X.com
                </a>
              </li>
              <li className="flex-[1_1_calc(50%-8px)] min-[1025px]:flex-none">
                <a
                  href="https://bsky.app/profile/vite.dev"
                  target="_blank"
                  rel="noreferrer"
                  className={actionLinkClass}
                >
                  <svg
                    className="size-[18px] dark:brightness-200 dark:invert"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#bluesky-icon" />
                  </svg>
                  Bluesky
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className={ticksClass} />
        <section className="h-12 border-t border-border min-[1025px]:h-[88px]" />
      </div>
    </div>
  );
}
