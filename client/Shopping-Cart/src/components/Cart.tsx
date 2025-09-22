import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../redux/reducers';
import type { CartItem } from '../redux/types/Types';
import {
    fetchCart,
    updateCartItem,
    removeFromCart,
} from '../redux/Action/action';

function Cart() {
    const dispatch = useDispatch();
    const { cartItems, loading, error, totalAmount, totalItems } = useSelector(
        (state: RootState) => state.cart
    );

    const [notification, setNotification] = useState<string | null>(null);

    useEffect(() => {
        dispatch(fetchCart() as any);
    }, [dispatch]);

    const formatPrice = (price: number) => {
        return price.toLocaleString('vi-VN') + ' VNĐ';
    };

    const handleQuantityChange = (productId: number, newQuantity: number) => {
        if (newQuantity > 0) {
            dispatch(updateCartItem(productId, newQuantity) as any);
        }
    };

    const handleUpdateItem = (productId: number) => {
        const cartItem = cartItems.find((item: CartItem) => item.product.id === productId);
        if (cartItem && cartItem.quantity > 0) {
            dispatch(updateCartItem(productId, cartItem.quantity) as any);
            showNotification('Cập nhật giỏ hàng thành công!');
        }
    };

    const handleRemoveItem = (productId: number) => {
        if (window.confirm('Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?')) {
            dispatch(removeFromCart(productId) as any);
            showNotification('Đã xóa sản phẩm khỏi giỏ hàng!');
        }
    };

    const showNotification = (message: string) => {
        setNotification(message);
        setTimeout(() => {
            setNotification(null);
        }, 3000);
    };

    if (loading) {
        return (
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
                <div className="panel panel-danger">
                    <div className="panel-heading">
                        <h1 className="panel-title">Your Cart</h1>
                    </div>
                    <div className="panel-body">
                        <div className="text-center">
                            <h4>Đang tải giỏ hàng...</h4>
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
                        <h1 className="panel-title">Your Cart</h1>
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
        <div>
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
                <div className="panel panel-danger">
                    <div className="panel-heading">
                        <h1 className="panel-title">Your Cart ({totalItems} items)</h1>
                    </div>
                    <div className="panel-body">
                        {cartItems.length === 0 ? (
                            <div className="text-center">
                                <h4>Giỏ hàng trống</h4>
                                <p>Chưa có sản phẩm nào trong giỏ hàng của bạn.</p>
                            </div>
                        ) : (
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th style={{ width: "4%" }}>STT</th>
                                        <th>Name</th>
                                        <th style={{ width: "15%" }}>Price</th>
                                        <th style={{ width: "10%" }}>Quantity</th>
                                        <th style={{ width: "15%" }}>Subtotal</th>
                                        <th style={{ width: "25%" }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody id="my-cart-body">
                                    {cartItems.map((item: CartItem, index: number) => (
                                        <tr key={item.product.id}>
                                            <th scope="row">{index + 1}</th>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                                    <img
                                                        src={item.product.image}
                                                        alt={item.product.name}
                                                        style={{
                                                            width: '40px',
                                                            height: '40px',
                                                            marginRight: '10px',
                                                            objectFit: 'cover'
                                                        }}
                                                    />
                                                    <span>{item.product.name}</span>
                                                </div>
                                            </td>
                                            <td>{formatPrice(item.product.price)}</td>
                                            <td>
                                                <input
                                                    name={`cart-item-quantity-${item.product.id}`}
                                                    type="number"
                                                    min="1"
                                                    value={item.quantity}
                                                    onChange={(e) => handleQuantityChange(item.product.id, parseInt(e.target.value))}
                                                    style={{ width: '60px' }}
                                                />
                                            </td>
                                            <td>
                                                <strong>{formatPrice(item.product.price * item.quantity)}</strong>
                                            </td>
                                            <td>
                                                <button
                                                    className="btn btn-info btn-xs"
                                                    onClick={() => handleUpdateItem(item.product.id)}
                                                    style={{ marginRight: '5px' }}
                                                >
                                                    Update
                                                </button>
                                                <button
                                                    className="btn btn-danger btn-xs"
                                                    onClick={() => handleRemoveItem(item.product.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot id="my-cart-footer">
                                    <tr>
                                        <td colSpan={4}>
                                            <strong>
                                                Có <span className="text-primary">{totalItems}</span> sản phẩm trong giỏ hàng.
                                            </strong>
                                        </td>
                                        <td colSpan={2} className="total-price text-left">
                                            <strong className="text-danger" style={{ fontSize: '18px' }}>
                                                Tổng: {formatPrice(totalAmount)}
                                            </strong>
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        )}
                    </div>
                </div>
                {notification && (
                    <div className="alert alert-success" role="alert">
                        <strong>Thành công!</strong> {notification}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;