import React, { useCallback, useMemo } from "react";
import {
  ChevronRight,
  Search,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { designTokens as tokens } from "../types/designTokens";
import LeftChevron from "../../public/left-chevron.png";
import RightChevron from "../../public/right-chevron.png";

/** 🔹 Reusable icon button for Lucide icons */
const IconButton: React.FC<{
  Icon: React.ElementType;
  label: string;
  onClick: () => void;
}> = React.memo(({ Icon, label, onClick }) => {
 
  const baseStyle = useMemo(
    () => ({
      color: tokens.colors.gray[400],
      transitionDuration: tokens.transitions.duration.fast,
    }),
    []
  );

  const handleEnter = useCallback(
    (e: React.MouseEvent<SVGElement>) => {
      e.currentTarget.style.color = tokens.components.pagination.iconHoverColor;
    },
    []
  );

  const handleLeave = useCallback(
    (e: React.MouseEvent<SVGElement>) => {
      e.currentTarget.style.color = tokens.colors.gray[400];
    },
    []
  );

  return (
    <Icon
      size={tokens.sizes.icon.sm}
      className="transition cursor-pointer"
      style={baseStyle}
      aria-label={label}
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    />
  );
});

/** 🔹 Reusable image button (for PNG icons) */
const ImageButton: React.FC<{
  src: string;
  label: string;
  onClick: () => void;
  width?: number | string;
  height?: number | string;
  className?: string;
}> = React.memo(({ src, label, onClick, width, height, className }) => {

  const baseStyle = useMemo(
    () => ({
      width: width || tokens.sizes.icon.sm,
      height: height || tokens.sizes.icon.sm,
      objectFit: "contain" as const,
      transitionDuration: tokens.transitions.duration.fast,
    }),
    [width, height]
  );

  const handleEnter = useCallback((e: React.MouseEvent<HTMLImageElement>) => {
    e.currentTarget.style.filter = "brightness(0.8)";
  }, []);

  const handleLeave = useCallback((e: React.MouseEvent<HTMLImageElement>) => {
    e.currentTarget.style.filter = "brightness(1)";
  }, []);

  return (
    <img
      src={src}
      alt={label}
      style={baseStyle}
      className={`transition cursor-pointer ${className || ""}`}
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    />
  );
});

/** 🎯 Main PaginationControls Component */
export const PaginationControls: React.FC = React.memo(() => {
  const iconSize = tokens.sizes.icon.sm;

  const containerStyle = useMemo(
    () => ({
      gap: tokens.components.pagination.spacing,
      color: tokens.colors.gray[500],
    }),
    []
  );

  const handleAction = useCallback((action: string) => {
    console.log(`Pagination: ${action}`);
  }, []);

  return (
    <div
      className="flex items-center text-xs -mt-2 mb-3"
      style={containerStyle}
      aria-label="Pagination Controls"
    >
      <IconButton Icon={Search} label="Search" onClick={() => handleAction("Search")} />

      <ImageButton
        src={LeftChevron}
        label="Left"
        width={iconSize}
        height={iconSize}
        className="-mr-1.5"
        onClick={() => handleAction("Go Previous")}
      />

      <IconButton
        Icon={ChevronsLeft}
        label="Go to Start"
        onClick={() => handleAction("Go to Start")}
      />
      <IconButton
        Icon={ChevronLeft}
        label="Previous"
        onClick={() => handleAction("Go Previous")}
      />

      <span
        className="font-semibold"
        style={{ color: tokens.components.pagination.activeTextColor }}
      >
        301–310
      </span>

      <IconButton
        Icon={ChevronRight}
        label="Next"
        onClick={() => handleAction("Go Next")}
      />
      <IconButton
        Icon={ChevronsRight}
        label="Go to End"
        onClick={() => handleAction("Go to End")}
      />

      <ImageButton
        src={RightChevron}
        label="Right"
        width={12}
        height={iconSize}
        className="-ml-1"
        onClick={() => handleAction("Go Next")}
      />
    </div>
  );
});
