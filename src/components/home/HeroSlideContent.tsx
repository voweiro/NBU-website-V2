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
  // Older API responses have no display mode; preserve their headings and links.
  const banner = slide.imageFit === 'contain';
  const words = slide.heading.trim().split(/\s+/);
  const Heading = preview ? 'h2' : 'h1';
  const imageProps = {
    src: resolveImageUrl(slide.src),
    alt: slide.heading || 'University announcement',
    priority,
  };

  return (
    <div className={styles.container + (preview ? ' ' + styles.preview : '')}>
      {banner ? (
        <div className={styles.banner}>
          <div className={styles.bannerLayout}>
            <div className={styles.content}>
              <Heading className={styles.heading}>{slide.heading}</Heading>
              {slide.subheading && <p className={styles.description}>{slide.subheading}</p>}
              <div className={styles.actions}>
                {slide.primaryBtnText && (preview ? (
                  <span className={styles.primary}>{slide.primaryBtnText}</span>
                ) : (
                  <Link className={styles.primary} href={slide.primaryBtnLink || '#'}>{slide.primaryBtnText}</Link>
                ))}
                {slide.secBtnText && (preview ? (
                  <span className={styles.secondary}>{slide.secBtnText}</span>
                ) : (
                  <Link className={styles.secondary} href={slide.secBtnLink || '#'}>{slide.secBtnText}</Link>
                ))}
              </div>
            </div>
            <div className={styles.bannerImage}>
              {slide.src && <Image {...imageProps} alt={imageProps.alt} width={1600} height={1600} sizes="(min-width: 768px) 45vw, 100vw" />}
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.cover}>
          <div className={styles.coverImage}>
            {slide.src && <Image {...imageProps} alt={imageProps.alt} fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: slide.imagePosition || 'center' }} />}
          </div>
          <div className={styles.overlay} aria-hidden="true" />
          <div className={styles.coverContent}>
            <Heading className={styles.heading}>
              {words.map((word, index) => (
                <span key={index} className={index === words.length - 1 ? styles.accent : undefined}>{word}{' '}</span>
              ))}
            </Heading>
            {slide.subheading && <p className={styles.description}>{slide.subheading}</p>}
            <div className={styles.actions}>
              {slide.primaryBtnText && (preview ? (
                <span className={styles.primary}>{slide.primaryBtnText}</span>
              ) : (
                <Link className={styles.primary} href={slide.primaryBtnLink || '#'}>{slide.primaryBtnText}</Link>
              ))}
              {slide.secBtnText && (preview ? (
                <span className={styles.secondary}>{slide.secBtnText}</span>
              ) : (
                <Link className={styles.secondary} href={slide.secBtnLink || '#'}>{slide.secBtnText}</Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
