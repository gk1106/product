import GetAllProducts from "../api/product";
import { useEffect, useState } from "react";
import "./ProductCart.css";

interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    rating: number;
    thumbnail: string;
}
interface ProductResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}


function ProductCart() {


    const [products, setProducts] = useState<Product[]>([]);
    const[total,setTotal]=useState<number>(0);

    const [loading, setLoading] = useState<boolean>(true);

    const [error, setError] = useState<string | null>(null);

    useEffect(()=>{
         const fetchProducts =async ()=>{
            try{
            const data: ProductResponse = await GetAllProducts();
            setProducts(data.products)
            setTotal(data.total);
         }catch(error){
            setError("Error while fetching data");
            console.error("Error while fetching data:", error);
         }finally{
            setLoading(false);  }
            

         };
         fetchProducts();
    },[])
  if (loading) {
        return <h2>Loading products...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }
    
return (
    <main className="store">

        <nav className="store-nav">
            <a className="brand" href="/">OBJECT<span>.</span></a>

            <div className="nav-links">
                <a href="/">Home</a>
                <a href="/products" className="active">Collection</a>
            </div>

            <div className="nav-count">
                COLLECTION / {total}
            </div>
        </nav>

        <section className="store-hero">
            <div>
                <p className="section-label">THE EVERYDAY EDIT — 2026</p>
                <h1>Things worth<br />keeping.</h1>
                <p className="hero-description">
                    Thoughtfully selected essentials.
                    Discover something you'll love.
                </p>
            </div>

            <div className="hero-side">
                <span>01 — {total.toString().padStart(2, "0")}</span>
                <p>Curated products<br />for modern living.</p>
            </div>
        </section>

        <section className="collection-heading">
            <div>
                <span>OUR COLLECTION</span>
                <h2>All products</h2>
            </div>
            <p>{products.length} ITEMS</p>
        </section>

        <section className="product-grid">
            {products.map((product, index) => (
                <article className="product-card" key={product.id}>

                    <div className="product-image">
                        <img
                            src={product.thumbnail}
                            alt={product.title}
                            loading="lazy"
                        />

                        <span className="product-number">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                    </div>

                    <div className="product-info">
                        <div>
                            <h3>{product.title}</h3>
                            <p>{product.description}</p>
                        </div>

                        <div className="product-meta">
                            <span>${product.price.toFixed(2)}</span>
                            <span>★ {product.rating}</span>
                        </div>
                    </div>

                </article>
            ))}
        </section>

        <footer className="store-footer">
            <span>OBJECT. © 2026</span>
            <span>LESS, BUT BETTER.</span>
        </footer>

    </main>



);
}

export default ProductCart;