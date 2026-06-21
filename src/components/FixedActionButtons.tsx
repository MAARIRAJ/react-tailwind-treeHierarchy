import React, { useCallback, useMemo } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { designTokens as tokens } from "../types/designTokens";
import BackDownImg from "../../public/back-down.png";
import BackTopImg from "../../public/back-to-top.png";

/** 🧩 Reusable ActionButton component (memoized) */
const ActionButton: React.FC<{
  label: string;
  onClick: (label: string) => void;
  Icon?: React.ElementType;
  imgSrc?: string;
 
}> = React.memo(({ Icon, imgSrc, label, onClick }) => {
  const baseStyle = useMemo(
    () => ({
      width: tokens.components.actionButtons.size,
      height: tokens.components.actionButtons.size,
      border: `${tokens.borders.width.thin} solid ${tokens.components.actionButtons.borderColor}`,
      backgroundColor: tokens.colors.background.card,
      boxShadow: tokens.shadows.md,
      color: tokens.colors.gray[600],
      transitionDuration: tokens.transitions.duration.normal,
    }),
    []
  );

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor =
      tokens.components.actionButtons.hoverBg;
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = tokens.colors.background.card;
  }, []);

  return (
    <button
      onClick={() => onClick(label)}
      className="rounded-full flex items-center justify-center transition"
      style={baseStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={label}
    >
      {Icon ? (
        <Icon size={tokens.sizes.icon.md} />
      ) : imgSrc ? (
        <img
          src={imgSrc}
          alt={label}
          width={tokens.sizes.icon.lg}
          height={tokens.sizes.icon.lg}
          className="object-contain"
        />
      ) : null}
    </button>
  );
});

/** 🎯 FixedActionButtons Component */
export const FixedActionButtons: React.FC = React.memo(() => {
  const handleClick = useCallback((label: string) => {
    console.log(`Fixed Action: ${label}`);
  }, []);

  const containerStyle = useMemo(
    () => ({
      gap: tokens.components.actionButtons.spacing,
    }),
    []
  );

  return (
    <div
      className="bottom-4 left-4 flex justify-end z-[100]"
      style={containerStyle}
      aria-label="Filter Actions"
    >
      {/* Lucide icons */}
      <ActionButton Icon={ArrowDown} label="Scroll Down" onClick={handleClick} />
      <ActionButton Icon={ArrowUp} label="Scroll Up" onClick={handleClick} />

      {/* Custom images */}
      <ActionButton imgSrc={BackDownImg} label="Back Down" onClick={handleClick} />
      <ActionButton imgSrc={BackTopImg} label="Back to Top" onClick={handleClick} />
    </div>
  );
});
