'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { NavItem } from '@/types/nav';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';
import { Icons } from '@/components/icons';

interface MainNavProps {
  items?: NavItem[];
}

export function MainNav({ items }: MainNavProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex items-center gap-6 md:gap-10"
    >
      <Link href="/" className="flex items-center space-x-2">
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 10 }}
        >
          <Icons.logo className="h-6 w-6" />
        </motion.div>
        <span className="inline-block font-bold tracking-tight text-foreground">
          {siteConfig.name}
        </span>
      </Link>

      {items?.length ? (
        <nav className="flex gap-4 md:gap-6">
          {items.map(
            (item, index) =>
              item.href && (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center text-sm font-medium transition-colors duration-200 hover:text-foreground/80 text-muted-foreground',
                      item.disabled &&
                        'cursor-not-allowed opacity-50 hover:text-muted-foreground'
                    )}
                  >
                    {item.title}
                  </Link>
                </motion.div>
              )
          )}
        </nav>
      ) : null}
    </motion.div>
  );
}

/*
✨ What’s Improved
Smooth entrance animation for the navbar.
Hover animations for logo and links (slight movement & scaling).
Clean Tailwind spacing and color transitions.
Disabled state feels softer, not broken.
Future-ready for dynamic theme changes or adaptive layout.

*/
