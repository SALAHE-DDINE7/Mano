import React, { useEffect, useState } from "react";
import Product from "./product";

export default function ProductList() {

    const [products, setProducts] = useState([]);

    const displayProduct = () => {
        return products.map((product,key) => {
            return <Product key={key} product={product} />;
        });
    };

    const getProducts = () => {
        try {
            fetch("https://fakestoreapi.com/products")
            .then(response => response.json())
            .then(response => setProducts(response))

        } catch (err) {
            console.error("Failed to fetch products:", err);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);
    return (
        <div className="container-fluid mx-auto w-75 my-3">
            <h1>List of Products</h1>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Image</th>
                        <th>Rating</th>
                    </tr>
                </thead>
                <tbody>
                    {displayProduct()}
                </tbody>
            </table>
        </div>
    )
}