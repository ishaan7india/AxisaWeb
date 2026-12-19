import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { publicUrl } from '../publicUrl';

interface RichContentProps {
  html: string;
  hasMath?: boolean;
  className?: string;
}

declare global {
  interface Window {
    MathJax?: {
      tex?: Record<string, unknown>;
      options?: Record<string, unknown>;
      startup?: {
        typeset?: boolean;
        promise?: Promise<void>;
      };
      typesetClear?: (elements?: HTMLElement[]) => void;
      typesetPromise?: (elements?: HTMLElement[]) => Promise<void>;
    };
  }
}

export function RichContent({ html, hasMath = false, className = '' }: RichContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Intercept internal links inside fetched HTML so navigation stays 100% inside our redesigned app
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;
      if (
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith(publicUrl('assets/')) ||
        href.startsWith(publicUrl('vendor/')) ||
        anchor.hasAttribute('download') ||
        anchor.getAttribute('target') === '_blank'
      ) {
        return;
      }
      if (href.startsWith('#')) {
        const target = el.ownerDocument.getElementById(href.slice(1));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
      if (href.startsWith('/')) {
        e.preventDefault();
        navigate(href);
      }
    };

    // Clean up redundant Drupal breadcrumb / hidden labels / empty wrappers after mount
    el.querySelectorAll('.breadcrumb, .visually-hidden, .pager, .node-readmore, .links').forEach((n) => {
      if (n.closest('.axisa-prose-raw')) return;
      n.remove();
    });

    // Make wide tables horizontally scrollable cleanly without breaking mobile layout
    el.querySelectorAll('table').forEach((table) => {
      if (table.parentElement?.classList.contains('axisa-table-wrap')) return;
      const wrap = document.createElement('div');
      wrap.className = 'axisa-table-wrap';
      table.parentNode?.insertBefore(wrap, table);
      wrap.appendChild(table);
    });

    // Ensure lazy loading & nice decoding on embedded images
    el.querySelectorAll('img').forEach((img) => {
      img.loading = 'lazy';
      img.decoding = 'async';
    });

    el.addEventListener('click', handleClick);
    return () => el.removeEventListener('click', handleClick);
  }, [html, navigate]);

  // Lazy-load MathJax whenever the rendered content contains LaTeX math or chemical equations
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const text = node.textContent || '';
    const needsMath =
      hasMath ||
      /\$[^$\n]{1,600}\$/.test(text) ||
      /\\\(|\\\[|\\frac|\\sqrt|\\rm\b|\\mathop|\\buildrel|\\to\b|\\longrightarrow|\\rightarrow/.test(text);
    if (!needsMath) return;

    let cancelled = false;
    const typeset = async () => {
      if (cancelled || !ref.current) return;
      try {
        if (window.MathJax?.startup?.promise) {
          await window.MathJax.startup.promise;
        }
        window.MathJax?.typesetClear?.([ref.current]);
        await window.MathJax?.typesetPromise?.([ref.current]);
      } catch {
        // Ignore transient MathJax cancellation
      }
    };

    if (window.MathJax?.typesetPromise) {
      typeset();
      return () => {
        cancelled = true;
      };
    }

    if (!window.MathJax) {
      window.MathJax = {
        tex: {
          inlineMath: [['$', '$'], ['\\(', '\\)']],
          displayMath: [['$$', '$$'], ['\\[', '\\]']],
          processEscapes: true,
        },
        options: {
          skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
        },
        startup: {
          typeset: false,
        },
      };
    }

    const existing = document.getElementById('axisa-mathjax') as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', typeset, { once: true });
      return () => {
        cancelled = true;
      };
    }

    const script = document.createElement('script');
    script.id = 'axisa-mathjax';
    script.src = publicUrl('vendor/mathjax/tex-mml-chtml.js');
    script.async = true;
    script.onload = typeset;
    document.head.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, [hasMath, html]);

  return (
    <div
      ref={ref}
      className={`axisa-prose ${className}`}
      dangerouslySetInnerHTML={{
        __html: html.replace(/((?:src|href)=["'])\/(assets|vendor)\//g, (_match, prefix: string, directory: string) =>
          `${prefix}${publicUrl(directory)}/`,
        ),
      }}
    />
  );
}

/** Utility to load any extracted page JSON by slug from /content/pages/<slug>.json */
export interface PagePayload {
  slug: string;
  path: string;
  url: string;
  category: string;
  grade: string;
  subject: string;
  kind: string;
  title: string;
  seoTitle: string;
  description: string;
  ogImage: string;
  wordCount: number;
  excerpt: string;
  images: string[];
  hasMath?: boolean;
  html: string;
}

export async function fetchPageContent(slug: string): Promise<PagePayload | null> {
  try {
    const res = await fetch(publicUrl(`content/pages/${slug}.json`));
    if (!res.ok) return null;
    return (await res.json()) as PagePayload;
  } catch {
    return null;
  }
}

export function stripLeadingH1(html: string): string {
  return html
    .replace(/<nav[^>]*aria-label="breadcrumb"[^>]*>[\s\S]*?<\/nav>/gi, '')
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '')
    .trim();
}
