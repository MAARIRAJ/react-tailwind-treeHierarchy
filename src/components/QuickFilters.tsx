import React, { useState, useCallback, useMemo } from "react";
import { RotateCcw, RotateCw } from "lucide-react";
import { filterData, type FilterItem } from "../types/filterData";
import HeaderIcon from "./HeaderIcon";
import SampleSVGIcon from "./SampleSVGIcon";
import TreeItem from "./TreeItem";
import { FixedActionButtons } from "./FixedActionButtons";
import { designTokens as tokens } from "../types/designTokens";
import filterIcon from "../../public/filterIcon.png";
import cancelIcon from "../../public/cancel.png";
import tickMarkIcon from "../../public/tick-mark.png";

/** 🔹 Precompute parent chains once (O(n) setup, O(1) lookup later) */
const buildParentMap = (data: FilterItem[]): Map<string, string[]> => {
  const map = new Map<string, string[]>();

  const traverse = (items: FilterItem[], path: string[] = []) => {
    for (const item of items) {
      map.set(item.id, [...path, item.id]);
      if (item.children) traverse(item.children, [...path, item.id]);
    }
  };

  traverse(data);
  return map;
};

const QuickFilter: React.FC = () => {
  const [activeIds, setActiveIds] = useState<string[]>([]);

  /** 🔹 Memoize static data & parent chain map */
  const memoizedFilterData = useMemo(() => filterData, []);
  const parentMap = useMemo(() => buildParentMap(memoizedFilterData), [memoizedFilterData]);

  /** 🔹 Stable handler references */
  const handleUndo = useCallback(() => console.log("Undo Filter Changes"), []);
  const handleRedo = useCallback(() => console.log("Redo Filter Changes"), []);
  const handleApply = useCallback(() => console.log("Apply Filter"), []);
  const handleCancel = useCallback(() => console.log("Cancel Filter"), []);

  /** 🔹 Optimized toggle (O(1) lookup via parentMap) */
  const toggleActive = useCallback(
    (id: string) => {
      const chain = parentMap.get(id) || [];
      setActiveIds((prev) => Array.from(new Set([...prev, ...chain])));
    },
    [parentMap]
  );

  /** 🔹 Move static inline styles outside render */
  const containerStyle = useMemo(
    () => ({ maxWidth: tokens.sizes.container.maxWidth }),
    []
  );

  const infoTextStyle = useMemo(
    () => ({
      fontSize: tokens.typography.fontSize.sm,
      color: tokens.colors.gray[500],
    }),
    []
  );

  const titleStyle = useMemo(
    () => ({
      fontSize: tokens.typography.fontSize.lg,
      color: tokens.colors.primary.text,
    }),
    []
  );

  const dividerStyle = useMemo(
    () => ({ color: tokens.components.header.dividerColor }),
    []
  );

  return (
    <div className="w-full bg-white rounded-lg shadow p-5" style={containerStyle}>
      {/* Header Section */}
      <div className="flex justify-between items-center mb-1">
        <div className="flex items-center mt-2">
          <img
            src={filterIcon}
            alt="Filter Icon"
            className="w-5 h-5 mr-1 object-contain"
          />
          <h2 className="font-semibold" style={titleStyle}>
            Quick Filter
          </h2>
        </div>

        <div className="flex items-center mt-1" style={{ marginLeft: tokens.components.header.iconSpacing }}>
          <HeaderIcon Icon={RotateCcw} className="-mr-1 text-gray-300" onClick={handleUndo} />
          <HeaderIcon Icon={RotateCw} onClick={handleRedo} className="text-gray-300 cursor-not-allowed" />
          <span className="-mt-1" style={dividerStyle}>
            {" | "}
          </span>
          <img
            src={tickMarkIcon}
            alt="Apply"
            className="w-5 h-4 object-contain cursor-pointer ml-1"
            onClick={handleApply}
          />
          <img
            src={cancelIcon}
            alt="Cancel"
            className="w-5 h-4 object-contain cursor-pointer ml-1"
            onClick={handleCancel}
          />
        </div>
      </div>

      {/* Info Text */}
      <p className="mb-5" style={infoTextStyle}>
        This work was done by Mari raj ❤️
      </p>

      {/* Tree Structure */}
      <div
        className="overflow-y-auto pr-2 w-full relative scrollbar-hide"
        style={{ height: tokens.sizes.container.treeHeight }}
      >
        {memoizedFilterData.map((item) => (
          <div key={item.id} className="flex items-start gap-2 w-full">
            <div className="mt-1.5">
              <SampleSVGIcon />
            </div>
            <TreeItem
              item={item}
              level={0}
              activeIds={activeIds}
              toggleActive={toggleActive}
            />
          </div>
        ))}
      </div>

      {/* Floating Buttons */}
      <FixedActionButtons />
    </div>
  );
};

export default React.memo(QuickFilter);
