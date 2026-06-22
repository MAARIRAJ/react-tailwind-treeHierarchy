import React, { useState, useMemo, useCallback } from "react";
import type { CSSProperties } from "react";
import type { FilterItem } from "../types/filterData";
import { ChevronRight, ChevronDown } from "lucide-react";
import { PaginationControls } from "./PaginationControls";
import { designTokens } from "../types/designTokens";

interface TreeItemProps {
  item: FilterItem;
  level?: number;
  isLast?: boolean;
  activeIds: string[];
  toggleActive: (id: string) => void;
}

const TreeItem: React.FC<TreeItemProps> = ({
  item,
  level = 0,
  isLast = false,
  activeIds,
  toggleActive,
}) => {
  const [open, setOpen] = useState(false);
  const hasChildren = !!item.children?.length;
  const isActive = activeIds.includes(item.id);

  const {
    spacing: { tree },
    colors,
    typography,
    borders,
    transitions,
    sizes,
    components: { treeItem },
  } = designTokens;

  const { itemPaddingBase, connectorOffset, connectorWidth, nodePadding } = tree;
  const { connectorColor, circleSize, hoverBg, expandTransition } = treeItem;
  const basePadding = itemPaddingBase;

  /** Toggle item selection */
  const handleItemClick = useCallback(() => {
    toggleActive(item.id);
    if (hasChildren) setOpen((prev) => !prev);
    else console.log(`Leaf item selected: ${item.name}`);
  }, [item.id, hasChildren, toggleActive, item.name]);

  /** Memoized styles */
  const itemRowStyle = useMemo<CSSProperties>(
    () => ({
      paddingLeft: `${level * basePadding}rem`,
      transition: `background-color ${transitions.duration.normal} ${transitions.easing.default}`,
    }),
    [level, basePadding, transitions.duration.normal, transitions.easing.default]
  );

  const labelStyle = useMemo<CSSProperties>(
    () => ({
      backgroundColor: isActive ? hoverBg : "transparent",
      padding: `${nodePadding.y} ${nodePadding.x}`,
      borderRadius: borders.radius.lg,
      transition: `background-color ${transitions.duration.normal} ${transitions.easing.default}`,
    }),
    [isActive, hoverBg, nodePadding, borders.radius.lg, transitions.duration.normal, transitions.easing.default]
  );

  const textStyle = useMemo<CSSProperties>(
    () => ({
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium as any,
      color: isActive ? colors.primary.text : colors.gray[400],
    }),
    [isActive, typography.fontSize.sm, typography.fontWeight.medium, colors.primary.text, colors.gray[400]]
  );

  const countStyle = useMemo<CSSProperties>(
    () => ({
      color: isActive ? colors.primary.text : colors.gray[400],
      fontSize: typography.fontSize.xs,
      fontWeight: isActive ? typography.fontWeight.bold : typography.fontWeight.medium,
    }),
    [isActive, colors, typography]
  );

  /** Memoized connector position */
  const connectorLeft = useMemo(() => (level -1) * basePadding + connectorOffset, [level, basePadding, connectorOffset]);

  /** Recursive children render (memoized) */
  const renderedChildren = useMemo(
    () =>
      open &&
      item.children?.map((child, idx) => (
        <TreeItem
          key={child.id}
          item={child}
          level={level + 1}
          isLast={idx === item.children!.length - 1}
          activeIds={activeIds}
          toggleActive={toggleActive}
        />
      )),
    [item.children, open, level, activeIds, toggleActive]
  );
 
  
  return (
    <div className="relative w-full">
      {/* Vertical connector line */}
      {level > 0 && (
        <div
          className="absolute w-px top-0 bottom-0 -ml-1"
          style={{
            left: `${connectorLeft}rem`,
            backgroundColor: connectorColor,
            zIndex: 0,
          }}
        />
      )}

      {/* Item row */}
      <div
        className="flex items-center cursor-pointer py-0.5 relative z-10"
        style={itemRowStyle}
        onClick={handleItemClick}
      >
        {/* Chevron / placeholder */}
        {hasChildren ? (
          open ? (
            <ChevronDown size={sizes.icon.md} className="mr-2" color={colors.gray[500]} />
          ) : (
            <ChevronRight size={sizes.icon.md} className="mr-2" color={colors.gray[500]} />
          )
        ) : (
          <span
            className="inline-block mr-2"
            style={{ width: `${sizes.icon.md / 16}rem` }}
          />
        )}

        {/* Horizontal line + circle */}
        {level > 0 && (
          <div
            className="absolute"
            style={{
              left: `${connectorLeft}rem`,
              width: `${connectorWidth}rem`,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            <div
              className="absolute top-1/2 -translate-y-1/2 h-px"
              style={{
                width: "3rem",
                backgroundColor: connectorColor,
                left: "-0.25rem",
              }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 rounded-full border"
              style={{
                left: "2.75rem",
                width: circleSize,
                height: circleSize,
                borderColor: colors.gray[400],
                backgroundColor: colors.background.card,
              }}
            />
          </div>
        )}

        {/* Label */}
        <div
          style={labelStyle}
          className="transition-colors"
        >
          <span style={textStyle}>
            {item.name}{" "}
            {item.count !== undefined && <span style={countStyle}>({item.count})</span>}
          </span>
        </div>
      </div>

      {/* Pagination for active items with children */}
      {isActive && hasChildren && (
        <div
          className="ml-auto flex items-center -mt-4 justify-end -mr-4"
          style={{
            paddingRight: designTokens.spacing.md,
            paddingLeft: `${level * basePadding}rem`,
          }}
        >
          <PaginationControls />
        </div>
      )}

      {/* Children */}
      <div
        className="overflow-hidden transition-all ease-in-out"
        style={{
          maxHeight: open ? "24rem" : "0",
          opacity: open ? 1 : 0,
          transition: `all ${expandTransition}ms ${transitions.easing.default}`,
        }}
      >
        {renderedChildren}
      </div>
    </div>
  );
};

export default React.memo(TreeItem);
