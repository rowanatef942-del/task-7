
const products = [
  { name: "Laptop", category: "Electronics", price: 25000, inStock: true, rating: 4.7 },
  { name: "Smartphone", category: "Electronics", price: 15000, inStock: false, rating: 4.2 },
  { name: "Smart Watch", category: "Electronics", price: 900, inStock: true, rating: 4.5 },
  { name: "Headphones", category: "Electronics", price: 800, inStock: true, rating: 3.9 },
  { name: "T-shirt", category: "Clothing", price: 350, inStock: true, rating: 4.1 },
  { name: "Sneakers", category: "Clothing", price: 900, inStock: false, rating: 4.6 },
  { name: "Jacket", category: "Clothing", price: 1200, inStock: true, rating: 4.8 },
  { name: "Backpack", category: "Accessories", price: 500, inStock: true, rating: 4.3 },
  { name: "Sunglasses", category: "Accessories", price: 700, inStock: false, rating: 3.7 },
];

//   المنتجات المتوفرة فقط
const availableProducts = products.filter((product) => product.inStock === true);

//   المنتجات اللي سعرها أقل من 1000
const  cheapeProducts = products.filter((product) => product.price < 1000);

//   المنتجات ذات التقييم العالي (rating >= 4.5)
const highRatedProducts = products.filter((product) => product.rating >= 4.5);

//   منتجات من نوع معين (Electronics) وسعرها أقل من 5000 ومتوفرة
const electronicsUnder5000 = products.filter(
  (product) => product.category === "Electronics" && product.price < 5000 && product.inStock === true);

//  دالة لطباعة النتائج في الـ console
function printProducts(title, products) {
  console.log(`⚪ ${title}`);
  products.forEach((product) => {
    console.log(`    ✅ ${product.name}   -   ${product.price} EGP    -   ⭐ ${product.rating}`);
  });
}

//  طباعة النتائج
printProducts("المنتجات المتوفرة", availableProducts);
printProducts("المنتجات الأرخص من 1000", cheapeProducts);
printProducts("المنتجات ذات التقييم العالي", highRatedProducts);
printProducts("إلكترونيات أقل من 5000 ومتوفرة", electronicsUnder5000);