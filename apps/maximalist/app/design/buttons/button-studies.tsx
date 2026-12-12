'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { LazyInquiry } from '@conce/storefront/features/inquiry/lazy-inquiry';
import copy from '@conce/storefront/shared/locales/button-studies.json';
import links from '@conce/storefront/shared/locales/public-links.json';
import './button-studies.css';

const families = ['tag', 'print', 'sign'] as const;
const surfaces = ['paper', 'ink', 'red'] as const;
const MotionLink = motion.create(Link);
const states = { initial: 'rest', whileHover: 'hover', whileFocus: 'hover', whileTap: 'press' };
const arrow = { rest: { x: 0 }, hover: { x: 4 }, press: { x: 1 } };

export function ButtonStudies() {
  const [surface, setSurface] = useState<(typeof surfaces)[number]>('paper');
  const [inquiry, setInquiry] = useState(false);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.16, ease: 'easeOut' }}>
      <main className="button-studies" lang="es-CL" data-surface={surface}>
        <div className="study-layout">
          <Link className="study-back" href="/#home">
            <span aria-hidden="true">←</span> {copy.home}
          </Link>
          <header className="study-header">
            <h1>{copy.title}</h1>
            <fieldset>
              <legend>{copy.background}</legend>
              {surfaces.map((item) => (
                <label key={item}>
                  <input
                    type="radio"
                    name="surface"
                    checked={surface === item}
                    onChange={() => setSurface(item)}
                  />
                  <i data-ink={item} aria-hidden="true" />
                  {copy[item]}
                </label>
              ))}
            </fieldset>
          </header>
          <div className="study-prints">
            {families.map((family) => (
              <article key={family}>
                <div className="study-stage">
                  {family === 'tag' && (
                    <MotionLink
                      href={links.routes.catalog}
                      className="study-action study-tag"
                      {...states}
                    >
                      <motion.span
                        className="tag-face"
                        variants={{
                          rest: { rotate: 0 },
                          hover: { rotate: -3 },
                          press: { rotate: 0 },
                        }}
                      >
                        <i aria-hidden="true" />
                        {copy.tag.action}
                        <span aria-hidden="true">↗</span>
                      </motion.span>
                    </MotionLink>
                  )}
                  {family === 'print' && (
                    <motion.button
                      type="button"
                      onClick={() => setInquiry(true)}
                      className="study-action study-print"
                      {...states}
                    >
                      <motion.span
                        variants={{
                          rest: { x: 0, y: 0 },
                          hover: { x: -2, y: -2 },
                          press: { x: 4, y: 4 },
                        }}
                      >
                        {copy.print.action}
                      </motion.span>
                    </motion.button>
                  )}
                  {family === 'sign' && (
                    <MotionLink href="/#store" className="study-action study-sign" {...states}>
                      {copy.sign.action}
                      <i aria-hidden="true">
                        <motion.b variants={arrow}>→</motion.b>
                      </i>
                    </MotionLink>
                  )}
                </div>
                <h2>{copy[family].name}</h2>
                <p>{copy[family].detail}</p>
              </article>
            ))}
          </div>
        </div>
      </main>
      {inquiry && <LazyInquiry intent="whatsapp" onClose={() => setInquiry(false)} />}
    </MotionConfig>
  );
}
