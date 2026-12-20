function maxProfit(prices) {
  let lowest = Infinity;
  let best = 0;

  for (const price of prices) {
    // 1. is this the lowest price so far?
      if (price < lowest) {
           lowest = price;   
      }
      if (price - lowest > best) {
          best = price - lowest;
      }
    // 2. if you sold today, would it beat your best profit?
  }

  return best;
}
