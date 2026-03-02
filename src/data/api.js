export const API_BASE = "http://localhost:5000";

export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error("โหลดสินค้าไม่สำเร็จ");
  return res.json();
}