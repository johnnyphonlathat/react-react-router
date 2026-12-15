import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function getProduct() {
      try {
        setIsError(false);
        const response = await axios.get(
          `http://localhost:4001/products/${id}`
        );
        setProduct(response.data.data);
      } catch (error) {
        setIsError(true);
      }
    }

    getProduct();
  }, [id]);

  return (
    <div>
      <h1>View Product Page</h1>
      {isError ? <h2>Request failed</h2> : null}
      {product ? (
        <div className="view-product-container">
          <h2>Name: {product.name}</h2>
          <p>Price: {product.price}</p>
          <p>Description: {product.description}</p>
        </div>
      ) : null}
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
