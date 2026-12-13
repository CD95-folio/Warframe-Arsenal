import React, { createContext, useContext, useState } from 'react';
import type { InspectorItemPayload } from '../data/itemAcquisitionCatalog';

interface ItemInspectorContextValue {
  activeItem: InspectorItemPayload | null;
  openItemInspector: (item: InspectorItemPayload) => void;
  closeItemInspector: () => void;
}

const ItemInspectorContext = createContext<ItemInspectorContextValue>({
  activeItem: null,
  openItemInspector: () => {},
  closeItemInspector: () => {},
});

export const ItemInspectorProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeItem, setActiveItem] = useState<InspectorItemPayload | null>(null);

  const openItemInspector = (item: InspectorItemPayload) => {
    setActiveItem(item);
  };

  const closeItemInspector = () => {
    setActiveItem(null);
  };

  return (
    <ItemInspectorContext.Provider
      value={{ activeItem, openItemInspector, closeItemInspector }}
    >
      {children}
    </ItemInspectorContext.Provider>
  );
};

export function useItemInspector(): ItemInspectorContextValue {
  return useContext(ItemInspectorContext);
}
