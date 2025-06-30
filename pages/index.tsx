import React, { useState, useEffect, useCallback, useRef } from "react";
import { Inter, Playfair } from 'next/font/google';
import { 
  ShoppingCart, 
  Search, 
  ChevronRight, 
  Plus, 
  Minus, 
  X, 
  ArrowRight,
  Check,
  Mail,
  ArrowUpRight,
  Percent
} from "lucide-react";

const playfair = Playfair({
  subsets: ['latin'],
  weight: ['300','400','500','700'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300','400','500','600','700'],
  display: 'swap',})

// Define types for our application data structures
interface PromoBannerProps {
  /** Background image URL */
  imageSrc: string;
  /** Main headline */
  title?: string;
  /** Sub-headline or description */
  subtitle?: string;
  /** Button label */
  buttonText?: string;
  /** Click handler for the button */
  onButtonClick?: () => void;
}

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  sizes?: string[];
  colors?: string[];
};

type CartItem = {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
};

type Toast = {
  id: string;
  message: string;
  type: "success" | "error" | "info";
};

type ModalProps = {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, size?: string, color?: string) => void;
};

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
};

type CartProps = {
  cartItems: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onCheckout: () => void;
};

type CheckoutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onConfirmOrder: () => void;
};

type ToastContainerProps = {
  toasts: Toast[];
  onDismiss: (id: string) => void;
};

// Product Data - now properly typed
const products: Product[] = [
  {
    id: 1,
    name: "Floating Highs",
    price: 145,
    image: "https://sandder.pe/wp-content/uploads/2024/06/AT09-NEGRO-400x400.jpg",
    description: "The iconic high-top silhouette reimagined with floating design elements.",
    category: "New Arrivals",
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["black", "white", "orange"]
  },
  {
    id: 2,
    name: "AeroGlide 9000",
    price: 210,
    image: "https://dojiw2m9tvv09.cloudfront.net/33507/product/M_ssw-azm-20710.jpg?58&time=1747084667",
    description: "The ultimate in comfort and style with our revolutionary AeroGlide cushioning.",
    category: "Featured",
    sizes: ["7", "8", "9", "10"],
    colors: ["black", "white", "blue", "red"]
  },
  {
    id: 3,
    name: "TechRunner Pro",
    price: 189,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLXnptqKdzjkspgvQVhWFVm6sSFzzn7LI5KQ&s",
    description: "Performance running shoes with cutting-edge tech for ultimate speed and comfort.",
    category: "Featured",
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["black", "white", "yellow", "blue"]
  },
  {
    id: 4,
    name: "UrbanBreeze Low",
    price: 125,
    image: "https://tatoo.ws/cache/l/article/18933/74325.jpg",
    description: "A lightweight urban shoe with maximum comfort and street-ready style.",
    category: "New Arrivals",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["black", "white", "orange", "brown"]
  },
  {
    id: 5,
    name: "LuxWalk 400",
    price: 299,
    image: "https://res.cloudinary.com/dr9fn4qkg/image/upload/q_auto/w_400/brooks-images/product-img/110447_158_l_wr.png",
    description: "Premium materials and advanced comfort technology for the ultimate luxury experience.",
    category: "Featured",
    sizes: ["8", "9", "10", "11"],
    colors: ["black", "white", "gray", "brown"]
  },
  {
    id: 6,
    name: "StreetSlam Dunk",
    price: 165,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlMIKCb9-_26YQXcL6E0dIjOOB1G1ck94e_w&s",
    description: "Inspired by court legends, these sneakers bring the energy of the streets to your feet.",
    category: "New Arrivals",
    sizes: ["7", "8", "9", "10"],
    colors: ["black", "white", "orange", "green"]
  },
  {
    id: 7,
    name: "ZenWalker",
    price: 210,
    image: "https://s3-us-west-2.amazonaws.com/stackline-product-images/42VL1PN20.jpg",
    description: "A minimalist design that emphasizes comfort and versatility for your everyday needs.",
    category: "Featured",
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["black", "white", "brown", "gray"]
  },
  {
    id: 8,
    name: "CityCruiser",
    price: 179,
    image: "https://www.amberjack.shop/cdn/shop/files/OG_Chestnut_Left.webp?v=1731346371&width=400",
    description: "Engineered for the urban landscape with durable materials and city-inspired aesthetics.",
    category: "New Arrivals",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["black", "white", "blue", "red"]
  }
];

// Collection Data - now properly typed
const collections = [
  {
    id: 1,
    title: "Summer Vibes",
    description: "Bright hues and fresh styles for the sunny days ahead",
    image: "https://i.pinimg.com/736x/47/1c/7e/471c7e15ac55aef0a1807b6213f7cf79.jpg",
  },
  {
    id: 2,
    title: "Retro Revival",
    description: "Classic designs with a modern twist for nostalgic fashion lovers",
    image: "https://i.pinimg.com/736x/c3/2f/f7/c32ff79eecfaa34ddf9b055c85c6c1de.jpg",
  },
  {
    id: 3,
    title: "Eco Friendly",
    description: "Sustainable materials and environmentally conscious manufacturing",
    image: "https://i.pinimg.com/736x/19/8b/b1/198bb12262a6d32e42b6e768841c7e99.jpg",
  },
];

// New helper function to get color display name
const getColorDisplayName = (color: string): string => {
  return color.charAt(0).toUpperCase() + color.slice(1);
};

// New helper function to get color class
const getColorClass = (color: string): string => {
  const colorClasses: Record<string, string> = {
    black: "bg-black",
    white: "bg-white border border-gray-200",
    orange: "bg-orange-500",
    blue: "bg-blue-500",
    red: "bg-red-500",
    yellow: "bg-yellow-500",
    green: "bg-green-500",
    brown: "bg-amber-700",
    gray: "bg-gray-500"
  };

  return colorClasses[color] || "bg-gray-500";
};

// Toast Container Component
const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`
            px-4 py-3 rounded-lg shadow-lg transition-all duration-300 transform animate-slide-in
            ${toast.type === "success" ? "bg-black text-white" : ""}
            ${toast.type === "error" ? "bg-red-500 text-white" : ""}
            ${toast.type === "info" ? "bg-blue-500 text-white" : ""}
          `}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm">{toast.message}</p>
            <button 
              onClick={() => onDismiss(toast.id)}
              className="ml-4 text-white hover:text-gray-200"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

// Modal Component
const Modal: React.FC<ModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState<number>(1);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, handleClickOutside]);

  useEffect(() => {
    if (isOpen) {
      setErrorMessage(null);
      setSelectedSize(product.sizes ? product.sizes[0] : undefined);
      setSelectedColor(product.colors ? product.colors[0] : undefined);
      setQuantity(1);
    }
  }, [isOpen, product]);

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setErrorMessage("Please select a size");
      return;
    }

    if (product.colors && product.colors.length > 0 && !selectedColor) {
      setErrorMessage("Please select a color");
      return;
    }

    onAddToCart(product, quantity, selectedSize, selectedColor);
    setErrorMessage(null);
  };

  const handleQuantityChange = (amount: number) => {
    const newQuantity = quantity + amount;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div 
        ref={modalRef}
        className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col"
      >
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div>
              <p className="text-gray-700 mb-4">{product.description}</p>
              <p className="text-2xl font-bold mb-4">${product.price}</p>
              
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-sm font-medium mb-2">Size</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        className={`px-3 py-1 border rounded ${
                          selectedSize === size 
                            ? "bg-black text-white border-black" 
                            : "border-gray-300 hover:border-gray-500"
                        }`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {product.colors && product.colors.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-sm font-medium mb-2">Color</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          selectedColor === color 
                            ? "ring-2 ring-black" 
                            : ""
                        }`}
                        onClick={() => setSelectedColor(color)}
                      >
                        <div className={`w-6 h-6 rounded-full ${getColorClass(color)}`}></div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mb-4">
                <h3 className="text-sm font-medium mb-2">Quantity</h3>
                <div className="flex items-center border border-gray-300 rounded w-24">
                  <button
                    className="px-2 py-1 text-gray-600 hover:text-gray-800"
                    onClick={() => handleQuantityChange(-1)}
                  >
                    <Minus size={16} />
                  </button>
                  <div className="flex-1 text-center py-1">{quantity}</div>
                  <button
                    className="px-2 py-1 text-gray-600 hover:text-gray-800"
                    onClick={() => handleQuantityChange(1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              
              {errorMessage && (
                <p className="text-red-500 text-sm mb-4">{errorMessage}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="p-6 border-t">
          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center"
          >
            <ShoppingCart size={20} className="mr-2" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

// Checkout Modal Component
const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, cartItems, onConfirmOrder }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [orderConfirmed, setOrderConfirmed] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
      setOrderConfirmed(false);
      setFormData({
        name: "",
        email: "",
        address: "",
        cardNumber: "",
        expiryDate: "",
        cvv: ""
      });
      setErrors({});
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, handleClickOutside]);

  const validateForm = (): boolean => {
    let isValid = true;
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
      isValid = false;
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
      isValid = false;
    }

    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
      isValid = false;
    } else if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = "Card number must be 16 digits";
      isValid = false;
    }

    if (!formData.expiryDate.trim()) {
      newErrors.expiryDate = "Expiry date is required";
      isValid = false;
    } else if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(formData.expiryDate)) {
      newErrors.expiryDate = "Expiry date must be MM/YY";
      isValid = false;
    }

    if (!formData.cvv.trim()) {
      newErrors.cvv = "CVV is required";
      isValid = false;
    } else if (formData.cvv.length !== 3) {
      newErrors.cvv = "CVV must be 3 digits";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === "cardNumber") {
      const formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      setFormData(prev => ({ ...prev, [name]: formattedValue }));
    } else if (name === "expiryDate") {
      let formattedValue = value.replace(/\//g, '');
      if (formattedValue.length >= 3) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
      }
      setFormData(prev => ({ ...prev, [name]: formattedValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsProcessing(true);

    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setOrderConfirmed(true);
      
      // Clear cart and close modal after showing confirmation
      setTimeout(() => {
        onConfirmOrder();
      }, 2000);
    }, 1500);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = 10; // Fixed shipping cost for simplicity
  const total = subtotal + shipping;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div 
        ref={modalRef}
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
      >
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Checkout</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          {!orderConfirmed ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-medium mb-4">Shipping Information</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black`}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Shipping Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black`}
                      placeholder="123 Main St, City, State, ZIP"
                    />
                    {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                  </div>
                  
                  <h3 className="text-lg font-medium mt-6 mb-4">Payment Information</h3>
                  
                  <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      maxLength={19}
                      className={`w-full px-3 py-2 border ${errors.cardNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black`}
                      placeholder="1234 5678 9012 3456"
                    />
                    {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                      <input
                        type="text"
                        id="expiryDate"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        maxLength={5}
                        className={`w-full px-3 py-2 border ${errors.expiryDate ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black`}
                        placeholder="MM/YY"
                      />
                      {errors.expiryDate && <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                      <input
                        type="password"
                        id="cvv"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength={3}
                        className={`w-full px-3 py-2 border ${errors.cvv ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black`}
                        placeholder="***"
                      />
                      {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                    </div>
                  </div>
                </form>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-4">Order Summary</h3>
                
                <div className="space-y-4 max-h-64 overflow-y-auto mb-4">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium">{item.product.name}</h4>
                        <p className="text-xs text-gray-500">
                          {item.size && `Size: ${item.size}`} {item.color && `| Color: ${getColorDisplayName(item.color)}`}
                        </p>
                        <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
                        <p className="text-sm font-medium">${item.product.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Check size={32} className="text-green-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
              <p className="text-gray-600 text-center">Thank you for your purchase. Your order will be shipped soon.</p>
            </div>
          )}
        </div>
        
        <div className="p-6 border-t">
          {!orderConfirmed ? (
            <button
              onClick={handleSubmit}
              disabled={isProcessing}
              className={`w-full py-3 rounded-lg transition-colors flex items-center justify-center ${
                isProcessing 
                  ? "bg-gray-400 text-white" 
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Processing...
                </>
              ) : (
                <>
                  Pay ${total.toFixed(2)}
                </>
              )}
            </button>
          ) : (
            <button
              onClick={onClose}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Cart Component
const Cart: React.FC<CartProps> = ({ cartItems, isOpen, onClose, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const cartRef = useRef<HTMLDivElement>(null);
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
      onClose();
    }
  }, [onClose]);  

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, handleClickOutside]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div
        ref={cartRef}
        className="bg-white w-full max-w-md h-full overflow-y-auto transition-transform transform animate-slide-in-right"
      >
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold">Your Cart ({cartItems.length})</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex gap-3 border-b pb-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium">{item.product.name}</h3>
                        <button 
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">
                        {item.size && `Size: ${item.size}`} {item.color && `| Color: ${getColorDisplayName(item.color)}`}
                      </p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center border border-gray-300 rounded">
                          <button
                            className="px-2 py-1 text-gray-600 hover:text-gray-800"
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          >
                            <Minus size={16} />
                          </button>
                          <div className="px-3 py-1">{item.quantity}</div>
                          <button
                            className="px-2 py-1 text-gray-600 hover:text-gray-800"
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <p className="font-medium">${item.product.price * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-600">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
              
              <button
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Product Card Component
const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  return (
    <div className="group bg-white rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div 
        className="aspect-square relative overflow-hidden cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <span className="px-4 py-2 bg-white rounded-full text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            Quick View
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-medium text-gray-900">{product.name}</h3>
          <span className="font-bold">${product.price}</span>
        </div>
        <p className="text-sm text-gray-500 mb-3">{product.category}</p>
        <div className="flex justify-between items-center">
          <div className="flex gap-1">
            {product.colors && product.colors.map((color) => (
              <div 
                key={color} 
                className={`w-3 h-3 rounded-full ${getColorClass(color)}`}
                title={getColorDisplayName(color)}
              ></div>
            ))}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-1 bg-black text-white px-3 py-1 rounded-full text-sm hover:bg-gray-800 transition-colors"
          >
            <ShoppingCart size={14} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

const WhatsNew: React.FC = () => {
  return (
    <div className="group bg-white rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg">
      
        <div className="bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-centergroup-hover:opacity-100">
          <span className={`${inter.className} px-4 py-2 bg-white rounded-full text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300`}>
            See What&apos;s New
          </span>
      
      </div>
    </div>
  );
};



const PromoBanner: React.FC<PromoBannerProps> = ({
  imageSrc,
  title = "Discover your new favorite in our Best Sellers Sale",
  buttonText = "Shop Collection",
  onButtonClick,
}) => (
  <div className="relative w-full h-96 overflow-hidden">
    {/* Background image */}
    <img
      src={imageSrc}
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
    />

    {/* Dark overlay */}
    <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4">
      {/* Content box */}
      <div className="bg-black bg-opacity-60 text-center px-8 py-6 rounded-lg shadow-lg max-w-md mx-auto">
        <Percent className="text-white text-3xl mb-4 mx-auto" />

        <h2 className="text-white text-2xl font-semibold leading-snug mb-6">
          {title}
        </h2>

        <button
          onClick={onButtonClick}
          className="inline-flex items-center text-white border border-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition"
        >
          {buttonText}
          <ArrowRight className="ml-2" />
        </button>
      </div>
    </div>
  </div>
);

// Main App Component
const FashionStore: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  // Add toast notifications
  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    
    // Auto dismiss after 3 seconds
    setTimeout(() => {
      dismissToast(id);
    }, 3000);
  };
  
  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };
  
  // Filter products based on category and search query
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];

  const handleAddToCart = (product: Product, quantity: number = 1, size?: string, color?: string) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.size === size && 
          item.color === color
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + quantity,
        };
        return updatedItems;
      } else {
        return [...prevItems, { product, quantity, size, color }];
      }
    });

    addToast(`${product.name} added to cart!`);
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    );
    
    addToast("Item removed from cart", "info");
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setEmailError("Email is required");
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }
    
    setEmailError(null);
    setIsSubscribed(true);
    
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail("");
    }, 3000);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      addToast("Your cart is empty", "info");
      return;
    }
    
    setIsCheckoutOpen(true);
  };

  const handleConfirmOrder = () => {
    setCartItems([]);
    addToast("Order confirmed! Thank you for your purchase.");
  };

  return (
    <div className={`min-h-screen bg-gray-50 dark:text-white text-gray-900 ${playfair.className} font-sans`}>
      {/* Header */}
      <header className="dark:bg-black bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold">SoleMates</h1>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#new-arrivals" className="hover:text-gray-600 transition-colors">New Arrivals</a>
              <a href="#featured" className="hover:text-gray-600 transition-colors">Featured</a>
              <a href="#collections" className="hover:text-gray-600 transition-colors">Collections</a>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="bg-gray-100 dark:bg-slate-700 rounded-full py-2 px-4 pl-10 w-48 focus:outline-none focus:ring-2 focus:ring-gray-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
            
            <button 
              className="relative hover:text-gray-600 transition-colors"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={24} />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-16 md:py-24 relative">
        <img className="absolute inset-0 w-full h-full object-cover overflow-hidden opacity-20" src="https://media.istockphoto.com/id/1148822167/es/foto/cerca-de-un-tiro-de-zapatos-de-corredor.jpg?s=612x612&w=0&k=20&c=yO6HrBRtqO2bLR-Hoy8awNgese9oM9geEidqCRBbhzA=" alt="Hero background" />
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-8xl font-bold mb-4">Step Up Your Style</h1>
            <p className={`text-lg md:text-xl text-gray-300 mb-8 ${inter.className}`}>Discover our latest footwear collection and elevate your everyday look with premium comfort and style.</p>
            <a 
              href="#new-arrivals" 
              className={`${inter.className} inline-flex items-center border border-white gap-2 bg-transparend text-white px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors`}
            >
              EXPLORE MORE <ArrowRight size={18} />
            </a>
          </div>
          <div className="md:w-1/2 flex justify-center">
            
          </div>
        </div>
      </section>

      {/* Product Categories Filter */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? "bg-black text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">
          {selectedCategory === "All" ? "All Products" : selectedCategory}
          {searchQuery && ` - Search results for "${searchQuery}"`}
        </h2>
        
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500">No products found. Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <WhatsNew />
            <PromoBanner imageSrc="https://media.istockphoto.com/id/1210120932/photo/close-up-of-athletic-woman-putting-on-sneakers.jpg?s=612x612&w=0&k=20&c=U4jBfMvYjX0Jl2qj76z2XiMznGlYB9T7dgbFT7HflDw="/>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}
      </section>

      {/* Featured Collections Section */}
      <section className="bg-gray-100 py-16" id="collections">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Featured Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <div 
                key={collection.id}
                className="bg-white rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={collection.image} 
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                    <span className="px-4 py-2 bg-white rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore Collection
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold mb-2">{collection.title}</h3>
                  <p className="text-gray-600 mb-4">{collection.description}</p>
                  <a href="#" className="text-sm font-medium flex items-center gap-1 group/link">
                    Shop Now <ArrowUpRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Best Sellers Section */}
      <section className="bg-white ">
        <div className="w-full">
          <img className="w-full  object-fill" src="https://images.pexels.com/photos/9333372/pexels-photo-9333372.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="" />
        </div>
      </section>
      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className={`text-3xl font-400 mb-4 ${inter.className}`}>Subscribe Us</h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">Subscribe to our newsletter for exclusive offers, new arrivals, and style inspiration.</p>
          
          {isSubscribed ? (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg max-w-md mx-auto">
              <p className="font-medium">Thank you for subscribing!</p>
            </div>
          ) : (
            <form 
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  className={`w-full px-4 py-3 border ${emailError ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black`}
                />
                {emailError && <p className="text-red-500 text-sm mt-1 text-left">{emailError}</p>}
              </div>
              <button
                type="submit"
                className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center"
              >
                <Mail size={18} className="mr-2" />
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-black py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">SoleMates</h3>
              <p className="text-gray-400">Elevating your style with premium footwear since 2023.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Shop</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">New Arrivals</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Featured</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Help</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Customer Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Size Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sustainability</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>© 2023 SoleMates. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Modals */}
      <Modal 
        product={selectedProduct!} 
        isOpen={isProductModalOpen} 
        onClose={() => setIsProductModalOpen(false)} 
        onAddToCart={handleAddToCart}
      />
      
      <Cart 
        cartItems={cartItems} 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
      
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        cartItems={cartItems} 
        onConfirmOrder={handleConfirmOrder}
      />
      
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default FashionStore;
// Zod Schema
export const Schema = {
    "commentary": "Constructing an online fashion store interface with browsing, cart, and subscription features.",
    "template": "nextjs-developer",
    "title": "Fashion Store",
    "description": "An online fashion store interface for browsing footwear and managing a cart.",
    "additional_dependencies": [],
    "has_additional_dependencies": false,
    "install_dependencies_command": "",
    "port": 3000,
    "file_path": "pages/index.tsx",
    "code": "<see code above>"
}