import { Link } from 'react-router-dom';
import { useCart } from 'react-use-cart';
import Swal from 'sweetalert2'; // استيراد SweetAlert2

const ProductCard = ({ product }) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product);
    
    // استخدام SweetAlert بدلاً من alert العادية
    Swal.fire({
      title: 'Added to Cart!',
      text: `${product.title} has been added successfully.`,
      icon: 'success',
      confirmButtonText: 'Great!',
      timer: 2000, // ستختفي الرسالة تلقائياً بعد ثانيتين
      timerProgressBar: true,
      confirmButtonColor: '#0d6efd' // لون أزرق يتناسب مع Bootstrap
    });
  };

  return (
    <div className="card h-100 shadow-sm text-center">
      <img
        src={product.image}
        className="card-img-top p-3"
        alt={product.title}
        style={{ height: '180px', objectFit: 'contain' }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{product.title}</h5>
        <p className="card-text fw-bold text-success fs-5">${product.price.toFixed(2)}</p>
        
        <div className="d-flex justify-content-between mt-auto gap-2">
          <Link to={`/product/${product.id}`} className="btn btn-sm btn-outline-secondary w-50">
            Details
          </Link>
          <button 
            className="btn btn-sm btn-primary w-50"
            onClick={handleAddToCart}
          >
            <i className="bi bi-cart-plus me-1"></i> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;