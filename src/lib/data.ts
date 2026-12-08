export type Status = "Paid" | "Pending" | "Shipped" | "Refunded";
export type Order = { id: string; customer: string; item: string; city: string; total: number; status: Status };
export type Product = { id: number; name: string; category: string; price: number; stock: number; sold: number };

export const money = (n: number) => "Rs " + n.toLocaleString("en-US");
export const LOW_STOCK = 10;

export const initialCategories = ["Tops", "Bottoms", "Shoes", "Outerwear", "Accessories"];

export const initialProducts: Product[] = [
  { id: 1, name: "Oversized hoodie", category: "Tops", price: 4200, stock: 38, sold: 142 },
  { id: 2, name: "Cargo pants", category: "Bottoms", price: 5900, stock: 6, sold: 96 },
  { id: 3, name: "Y2K baby tee", category: "Tops", price: 1800, stock: 54, sold: 121 },
  { id: 4, name: "Platform sneakers", category: "Shoes", price: 8500, stock: 4, sold: 77 },
  { id: 5, name: "Puffer vest", category: "Outerwear", price: 7200, stock: 19, sold: 64 },
  { id: 6, name: "Bucket hat", category: "Accessories", price: 1500, stock: 81, sold: 58 },
  { id: 7, name: "Denim jacket", category: "Outerwear", price: 6400, stock: 12, sold: 49 },
];

export const orders: Order[] = [
  { id: "#GZ-1048", customer: "Aisha Khan", item: "Oversized hoodie", city: "Karachi", total: 4200, status: "Paid" },
  { id: "#GZ-1047", customer: "Hamza Ali", item: "Cargo pants", city: "Lahore", total: 5900, status: "Shipped" },
  { id: "#GZ-1046", customer: "Mehak Raza", item: "Y2K baby tee", city: "Islamabad", total: 1800, status: "Pending" },
  { id: "#GZ-1045", customer: "Zoya Malik", item: "Platform sneakers", city: "Karachi", total: 8500, status: "Paid" },
  { id: "#GZ-1044", customer: "Daniyal Shah", item: "Graphic tee set", city: "Faisalabad", total: 3600, status: "Refunded" },
  { id: "#GZ-1043", customer: "Hira Noor", item: "Puffer vest", city: "Lahore", total: 7200, status: "Shipped" },
  { id: "#GZ-1042", customer: "Usman Tariq", item: "Bucket hat", city: "Karachi", total: 1500, status: "Paid" },
  { id: "#GZ-1041", customer: "Sana Iqbal", item: "Denim jacket", city: "Multan", total: 6400, status: "Pending" },
];

export const revenue: Record<7 | 30, number[]> = {
  7: [41, 52, 48, 66, 59, 83, 91],
  30: [30, 34, 29, 41, 45, 38, 52, 49, 55, 61, 47, 58, 66, 63, 59, 72, 70, 64, 78, 81, 74, 69, 85, 88, 79, 92, 95, 87, 99, 104],
};