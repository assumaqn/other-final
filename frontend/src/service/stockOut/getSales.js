
import { getStockOut } from "./getStockOut";

export async function getSales() {
  const stockOut = await getStockOut();
  const sales = stockOut.filter((item) => item.reason === "sale");
  console.log(sales);
  return sales;
}
