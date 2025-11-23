const USD_TO_CRC = 535;

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

const crcFormatter = new Intl.NumberFormat("es-CR", {
  style: "currency",
  currency: "CRC",
  minimumFractionDigits: 0,
});

export function formatUSD(amount: number) {
  return usdFormatter.format(amount);
}

export function formatCRC(amount: number) {
  return crcFormatter.format(amount);
}

export function convertUSDToCRC(amount: number) {
  return amount * USD_TO_CRC;
}

export function getCurrencySummary(amountUSD: number) {
  return {
    usd: formatUSD(amountUSD),
    crc: formatCRC(convertUSDToCRC(amountUSD)),
  };
}

export function applyDiscount(amountUSD: number, discountPercentage?: number) {
  if (!discountPercentage) {
    return amountUSD;
  }
  const clamped = Math.min(Math.max(discountPercentage, 0), 90);
  return Number((amountUSD * (1 - clamped / 100)).toFixed(2));
}

