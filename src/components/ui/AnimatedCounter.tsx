import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
}
export function AnimatedCounter({
  value,
  duration = 1,
  className = ''
}: AnimatedCounterProps) {
  const spring = useSpring(0, {
    duration: duration * 1000
  });
  const display = useTransform(spring, current => Math.round(current).toLocaleString());
  useEffect(() => {
    spring.set(value);
  }, [spring, value]);
  return <motion.span className={className}>{display}</motion.span>;
}