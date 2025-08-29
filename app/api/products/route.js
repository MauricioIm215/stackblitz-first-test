// app/api/products/route.js

export async function GET() {
  const products = [
    { id: 1, name: 'Laptop Demo', price: 1200 },
    { id: 2, name: 'Mouse Demo', price: 25 },
  ];

  return new Response(JSON.stringify(products), {
    headers: { 'Content-Type': 'application/json' },
  });
}
