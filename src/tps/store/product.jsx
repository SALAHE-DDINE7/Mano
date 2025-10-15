export default function Product({ product }) {
    return (
        <tr>
            <td>{product.id}</td>
            <td>{product.title}</td>
            <td>{product.price}</td>
            <td>{product.description}</td>
            <td>{product.category}</td>
            <td>
                {product.image ? (
                    <img src={product.image} alt={product.title} style={{ width: 60 }} />
                ) : (
                    "-"
                )}
            </td>
            <td>{product.rating?.rate ?? "-"}</td>
        </tr>
    );
}