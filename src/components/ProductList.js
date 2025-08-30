import React from "react";

const products = [
  { id: 1, name: "Croissant", price: "$12.00", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZlMb8KNS3JmzNCvzDDYGKSxdP4izQ1CePRw&s" },
  { id: 2, name: "Chocolate Cake", price: "$150.00", img: "https://www.fnp.com//images/pr/l/v20240909174718/velvety-chocolate-truffle-cakes-half-kg_1.jpg" },
  { id: 3, name: "Baguette", price: "$25.00", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1iVnJqFOH_K8WYo2iihRL3CAzwoEIjCfgIg&s" },
  { id: 4, name: "Vanilla Ice-Cream", price: "$10.50", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnI_vKP5kWVIQLjokMy_PHhIrATz1ONmJEPQ&s" },
  { id: 5, name: "PineApple Cake", price: "$100.00", img: "https://chocomans.com/wp-content/uploads/2021/07/Pineapple-Half-KG.png" }, 
  { id: 6, name: "Brownie", price: "$35.00", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvMY1HrAbb1DIPVBO0WJttHQI_rnv-4Uogqg&s" },
  { id: 7, name: "Donout", price: "$65.00", img: "https://www.shutterstock.com/image-photo/glazed-donut-colored-sprinkles-background-600nw-2549605063.jpg" },
  { id: 8, name: "CoolCake", price: "$250.00", img: "https://t3.ftcdn.net/jpg/06/02/05/18/360_F_602051873_pbb9vLBzDeu2OJN8xHBX4n5tYjf6iGIP.jpg" },
];

function ProductList() {
  return (
    <section className="products" id="products">
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;
