import React, { useCallback, useMemo } from "react";
import { designTokens as tokens } from "../types/designTokens";

interface HeaderIconProps {
  Icon: React.ElementType;
  onClick: () => void;
  className?: string;
  hoverColor?: string;
}

const HeaderIcon: React.FC<HeaderIconProps> = React.memo(
  ({ Icon, onClick, className, hoverColor }) => {
    const defaultColor = tokens.colors.gray[500];
    const defaultHoverColor = hoverColor || tokens.colors.primary.text;

    /** 🎨 Memoized base styles */
    const buttonStyle = useMemo(
      () => ({
        transitionDuration: tokens.transitions.duration.normal,
        transitionTimingFunction: tokens.transitions.easing.default,
        color: className ? undefined : defaultColor,
      }),
      [className, defaultColor]
    );

    /** 🖱️ Stable hover handlers */
    const handleMouseEnter = useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!className) e.currentTarget.style.color = defaultHoverColor;
      },
      [className, defaultHoverColor]
    );

    const handleMouseLeave = useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!className) e.currentTarget.style.color = defaultColor;
      },
      [className, defaultColor]
    );

    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="header action"
        className={`p-1 rounded-full transition-colors focus:outline-none ${className || ""}`}
        style={buttonStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Icon size={tokens.sizes.icon.lg} />
      </button>
    );
  }
);

export default HeaderIcon;
