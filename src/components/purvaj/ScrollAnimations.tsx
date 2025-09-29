import React from "react";
import { motion } from "framer-motion";
import { TreePine, Vault, Flame } from "lucide-react";

interface ScrollAnimationProps {
  type: 'tree' | 'vault' | 'ritual';
  inView: boolean;
}

export const ScrollAnimation: React.FC<ScrollAnimationProps> = ({ type, inView }) => {
  if (type === 'tree') {
    return null;
  }

  if (type === 'vault') {
    return null;
  }

  if (type === 'ritual') {
    return null;
  }

  return null;
};

export default ScrollAnimation;