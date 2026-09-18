'use client';

import Image from 'next/image';
import Link from 'next/link';
import { resolveImageUrl } from '@/lib/utils';
import type { HeroSlide } from '@/store/services/heroSlidesService';
import styles from './HeroSlideContent.module.css';

export type SlideContent = Pick<HeroSlide, 'src' | 'heading' | 'subheading' | 'primaryBtnText' | 'primaryBtnLink' | 'secBtnText' | 'secBtnLink' | 'imageFit' | 'imagePosition'>;

export default function HeroSlideContent({ slide, preview = false, priority = false }: {
  slide: SlideContent;
  preview?: boolean;
  priority?: boolean;
}) {
  const cover = slide.imageFit === 'cover';
  const words = slide.heading.trim().split(/\s+/);
  const Heading = preview ? 'h2' : 'h1';
  const image = slide.src ? (
    <Image
      src={resolveImageUrl(slide.src)}
      alt={slide.heading || 'University announcement'}
      fill
      sizes="100vw"
      style={{ objectFit: cover ? 'cover' : 'contain', objectPosition: cover ? slide.imagePosition || 'center' : 'center' }}
      priority={priority}
    />
  ) : null;

  return (
    <div className={styles.container + (preview ? ' ' + styles.preview : '')}>
      <div className={cover ? styles.cover : styles.full}>
        {!cover && slide.src && (
          <div className={styles.backdrop} aria-hidden="true">
            <Image src={resolveImageUrl(slide.src)} alt="" fill sizes="100vw" quality={50} />
          </div>
        )}
        <div className={styles.image}>
          {!cover && slide.primaryBtnLink && !preview ? (
            <Link href={slide.primaryBtnLink} className={styles.posterLink} aria-label={slide.heading + (slide.primaryBtnText ? ': ' + slide.primaryBtnText : '')}>
              {image}
            </Link>
          ) : image}
        </div>
        {cover && (
          <>
            <div className={styles.overlay} />
            <div className={styles.content}>
              <div className={styles.copy}>
                <Heading className={styles.heading}>
                  {words.map((word, i) => (
                    <span key={i} className={i === words.length - 1 ? styles.accent : undefined}>{word}{' '}</span>
                  ))}
                </Heading>
                {slide.subheading && <p className={styles.description}>{slide.subheading}</p>}
              </div>
              <div className={styles.actions}>
                {slide.primaryBtnText && (preview ? (
                  <span className={styles.primary}>{slide.primaryBtnText} &rarr;</span>
                ) : (
                  <Link className={styles.primary} href={slide.primaryBtnLink || '#'}>{slide.primaryBtnText} &rarr;</Link>
                ))}
                {slide.secBtnText && (preview ? (
                  <span className={styles.secondary}>{slide.secBtnText}</span>
                ) : (
                  <Link className={styles.secondary} href={slide.secBtnLink || '#'}>{slide.secBtnText}</Link>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
