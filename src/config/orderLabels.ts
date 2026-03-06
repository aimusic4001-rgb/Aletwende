import { Shirt, Wrench, Utensils } from 'lucide-react';
import React from 'react';

export type OrderCategory = 'food' | 'clothes' | 'hardware';

interface CategoryLabels {
  viewButton: string;
  addButton: string;
  itemsAdded: (count: number) => string;
  modalTitle: (count: number) => string;
  stopModalTitle: string;
  itemsLabel: string;
  subtotalLabel: string;
  cancelOrderLabel: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  iconEmoji: string;
}

const categoryConfig: Record<OrderCategory, CategoryLabels> = {
  food: {
    viewButton: 'View your foodies',
    addButton: 'Add food',
    itemsAdded: (count: number) => `Food added (${count})`,
    modalTitle: (count: number) => `Your Food (${count})`,
    stopModalTitle: 'Select Food for Stop',
    itemsLabel: 'Food Items',
    subtotalLabel: 'Food subtotal',
    cancelOrderLabel: 'food order',
    icon: Utensils,
    iconEmoji: '🍔',
  },
  clothes: {
    viewButton: 'View your items',
    addButton: 'Add items',
    itemsAdded: (count: number) => `Items added (${count})`,
    modalTitle: (count: number) => `Your Items (${count})`,
    stopModalTitle: 'Select Items for Stop',
    itemsLabel: 'Items',
    subtotalLabel: 'Item subtotal',
    cancelOrderLabel: 'order',
    icon: Shirt,
    iconEmoji: '👕',
  },
  hardware: {
    viewButton: 'View your items',
    addButton: 'Add items',
    itemsAdded: (count: number) => `Items added (${count})`,
    modalTitle: (count: number) => `Your Items (${count})`,
    stopModalTitle: 'Select Items for Stop',
    itemsLabel: 'Items',
    subtotalLabel: 'Item subtotal',
    cancelOrderLabel: 'order',
    icon: Wrench,
    iconEmoji: '🔧',
  },
};

export function getOrderLabels(category: OrderCategory): CategoryLabels {
  return categoryConfig[category] || categoryConfig.food;
}

export function getCategoryIcon(category: OrderCategory): React.ReactNode {
  const config = categoryConfig[category];
  const IconComponent = config.icon;
  
  if (category === 'food') {
    return React.createElement('span', { className: 'text-sm' }, config.iconEmoji);
  }
  
  const colorClass = category === 'clothes' ? 'text-blue-600' : 'text-amber-600';
  return React.createElement(IconComponent, { size: 14, className: colorClass });
}

export function getDeliveryCardIcon(category: OrderCategory): React.ReactNode {
  const config = categoryConfig[category];
  const IconComponent = config.icon;
  
  if (category === 'food') {
    return React.createElement('span', null, config.iconEmoji);
  }
  
  const colorClass = category === 'clothes' ? 'text-blue-600' : 'text-amber-600';
  return React.createElement(IconComponent, { size: 14, className: colorClass });
}
