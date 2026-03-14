export type SMSCommand = {
  command: 'CROP_REGISTER' | 'PRICE_QUERY' | 'TRUCK_BOOK' | 'STORAGE_REQUEST' | 'UNKNOWN';
  crop?: string;
  quantity?: string;
  area?: string;
  weight?: string;
  originalText: string;
};

export const parseSMSCommand = (text: string): SMSCommand => {
  const normalized = text.toUpperCase().trim();
  const words = normalized.split(/\s+/);

  if (normalized.startsWith('CROP')) {
    // Example: CROP TOMATO 2ACRE
    return {
      command: 'CROP_REGISTER',
      crop: words[1]?.toLowerCase(),
      area: words.slice(2).join(' ').toLowerCase(),
      originalText: text
    };
  }

  if (normalized.startsWith('PRICE')) {
    // Example: PRICE ONION
    return {
      command: 'PRICE_QUERY',
      crop: words[1]?.toLowerCase(),
      originalText: text
    };
  }

  if (normalized.startsWith('BOOK TRUCK')) {
    // Example: BOOK TRUCK 5TON
    const weightIndex = words.indexOf('TRUCK') + 1;
    return {
      command: 'TRUCK_BOOK',
      weight: words[weightIndex]?.toLowerCase(),
      originalText: text
    };
  }

  if (normalized.startsWith('STORAGE REQUEST')) {
    // Example: STORAGE REQUEST 500KG
    const quantityIndex = words.indexOf('REQUEST') + 1;
    return {
      command: 'STORAGE_REQUEST',
      quantity: words[quantityIndex]?.toLowerCase(),
      originalText: text
    };
  }

  return {
    command: 'UNKNOWN',
    originalText: text
  };
};
