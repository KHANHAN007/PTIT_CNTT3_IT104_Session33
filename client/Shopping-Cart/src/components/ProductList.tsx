import { useDispatch, useSelector } from 'react-redux'
import type { Product } from '../redux/types/Types';
import { useEffect, useState } from 'react';
import { fetchProducts, addToCart } from '../redux/Action/action';
import type { RootState } from '../redux/reducers';

function ProductList() {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state: RootState) => state.products);
    const [notification, setNotification] = useState<string | null>(null);

    useEffect(() => {
        dispatch(fetchProducts() as any);
    }, [dispatch]);

    const formatPrice = (price: number) => {
        return price.toLocaleString('vi-VN') + ' VNĐ';
    };

    const handleAddToCart = (product: Product) => {
        dispatch(addToCart(product, 1) as any);
        setNotification(`Đã thêm "${product.name}" vào giỏ hàng!`);
        setTimeout(() => setNotification(null), 3000);
    };

    if (loading) {
        return (
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
                <div className="panel panel-primary">
                    <div className="panel-heading">
                        <h1 className="panel-title">List Products</h1>
                    </div>
                    <div className="panel-body">
                        <div className="text-center">
                            <h4>Đang tải sản phẩm...</h4>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
                <div className="panel panel-danger">
                    <div className="panel-heading">
                        <h1 className="panel-title">List Products</h1>
                    </div>
                    <div className="panel-body">
                        <div className="alert alert-danger">
                            <strong>Lỗi:</strong> {error}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
    return (
        <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
            <div className="panel panel-primary">
                <div className="panel-heading">
                    <h1 className="panel-title">List Products ({products.length} sản phẩm)</h1>
                </div>
                <div className="panel-body" id="list-product">
                    {notification && (
                        <div className="alert alert-success" style={{ marginBottom: '15px' }}>
                            {notification}
                        </div>
                    )}

                    {products.length === 0 ? (
                        <div className="text-center">
                            <h4>Không có sản phẩm nào</h4>
                        </div>
                    ) : (
                        products.map((product: Product) => (
                            <div key={product.id} className="media product" style={{ marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
                                <div className="media-left">
                                    <a href="#">
                                        <img
                                            className="media-object"
                                            src={product.image || "images/default-product.jpg"}
                                            alt={product.name}
                                            style={{
                                                width: '120px',
                                                height: '120px',
                                                objectFit: 'cover',
                                                borderRadius: '8px'
                                            }}
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = "images/default-product.jpg";
                                            }}
                                        />
                                    </a>
                                </div>
                                <div className="media-body">
                                    <h4 className="media-heading">{product.name}</h4>
                                    <p style={{
                                        color: '#666',
                                        marginBottom: '10px',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    }}>
                                        {product.description}
                                    </p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span className="price" style={{
                                            color: '#e74c3c',
                                            fontSize: '18px',
                                            fontWeight: 'bold'
                                        }}>
                                            {formatPrice(product.price)}
                                        </span>
                                        <span style={{
                                            color: product.quantity > 0 ? '#27ae60' : '#e74c3c',
                                            fontSize: '14px',
                                            fontWeight: '500'
                                        }}>
                                            {product.quantity > 0 ? `Còn ${product.quantity} sản phẩm` : 'Hết hàng'}
                                        </span>
                                    </div>
                                    <div style={{ marginTop: '10px' }}>
                                        <button
                                            className="btn btn-primary btn-sm"
                                            disabled={product.quantity === 0}
                                            onClick={() => handleAddToCart(product)}
                                            style={{
                                                opacity: product.quantity === 0 ? 0.5 : 1,
                                                cursor: product.quantity === 0 ? 'not-allowed' : 'pointer'
                                            }}
                                        >
                                            {product.quantity === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductList