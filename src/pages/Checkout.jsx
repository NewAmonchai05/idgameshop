import React, { useState } from "react";
import { TagIcon, WarningIcon } from "../components/Icons";

export default function Checkout({
  cart,
  removeFromCart,
  onBackToCart,
}) {
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");

  if (!cart || cart.length === 0) return <div className="container mx-auto py-8">ตะกร้าว่าง</div>;

  const total = cart.reduce((sum, item) => sum + (Number(item.price) * item.qty), 0).toFixed(2);

  const handleProceed = () => {
    if (!email || !firstName || !lastName || !phone) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }
    
    const orderDetails = {
      email,
      firstName,
      lastName,
      phone,
      paymentMethod,
      items: cart,
      total
    };
    
    alert(`ยืนยันการสั่งซื้อ\nชื่อ: ${firstName} ${lastName}\nโทร: ${phone}\nวิธีชำระเงิน: ${paymentMethod === 'bank' ? 'โอนผ่านธนาคาร' : 'จ่ายด้วย QR'}\nรวม: ฿${total}`);
    console.log("Order:", orderDetails);
  };

  return (
    <div className="checkout-page-wrapper">
      <div className="checkout-container">
        <div className="checkout-left">
          <div className="checkout-breadcrumb">
            <span className="text-gray">ตะกร้า</span> &gt; <strong>ข้อมูลการชำระเงิน</strong> &gt; <span className="text-gray">ยืนยัน</span>
          </div>

          <div className="form-section">
            <h3 className="form-title">ข้อมูลผู้ซื้อ</h3>
            <input 
              type="email" 
              placeholder="อีเมล *" 
              className="checkout-input full-width"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="input-row">
              <input 
                type="text" 
                placeholder="ชื่อจริง *" 
                className="checkout-input half-width"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input 
                type="text" 
                placeholder="นามสกุล *" 
                className="checkout-input half-width"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <input 
              type="tel" 
              placeholder="โทรศัพท์ *" 
              className="checkout-input full-width"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-section">
            <h3 className="form-title">วิธีการชำระเงิน</h3>
            
            <div className="payment-option">
              <label className="payment-label">
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="payment-radio"
                />
                <span className="payment-text">
                  <span className="payment-title">🏦 โอนผ่านธนาคาร</span>
                  <span className="payment-desc">โอนเงินไปยังบัญชีธนาคารของร้านค้า</span>
                </span>
              </label>
            </div>

            <div className="payment-option">
              <label className="payment-label">
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="qr"
                  checked={paymentMethod === "qr"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="payment-radio"
                />
                <span className="payment-text">
                  <span className="payment-title">📱 จ่ายด้วย QR Code</span>
                  <span className="payment-desc">สแกน QR Code เพื่อชำระเงิน</span>
                </span>
              </label>
            </div>
          </div>

          <div className="checkout-actions-row">
            <a href="#" className="back-link" onClick={(e) => { e.preventDefault(); onBackToCart(); }}>
              &lt; กลับไปยังตะกร้า
            </a>
            <button className="btn-proceed" onClick={handleProceed}>ยืนยันการสั่งซื้อ</button>
          </div>

          <div className="checkout-warning">
            <WarningIcon />
            <p>หลังจากยืนยันการสั่งซื้อ เราจะส่งข้อมูลการชำระเงินไปยังอีเมลของคุณ</p>
          </div>
        </div>

        <div className="checkout-right">
          {cart.map((item) => (
            <div key={item.id} className="summary-product-item">
              <div className="summary-product-image-wrap">
                <img src={item.image} alt={item.name} />
                <span className="summary-badge">{item.qty}</span>
              </div>

              <div className="summary-product-details">
                <h4>ไอดี {item.name}</h4>
                <p className="summary-subtitle">Global (ทั่วโลก)</p>
                <div className="summary-qty-controls">
                  <button className="sq-btn" onClick={() => removeFromCart(item.id)}>ลบ</button>
                  <span className="sq-num">x{item.qty}</span>
                </div>
              </div>

              <div className="summary-product-price">฿ {(Number(item.price) * item.qty).toFixed(2)}</div>
            </div>
          ))}

          <div className="summary-coupon">
            <TagIcon />
            <span>มีรหัสคูปองไหม? <a href="#" className="coupon-link">เพิ่ม</a></span>
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>รวมสินค้า {cart.reduce((sum, item) => sum + item.qty, 0)} ชิ้น</span>
              <span>฿ {total}</span>
            </div>
            <div className="summary-row total-row">
              <span>รวมทั้งหมด</span>
              <span className="total-price">฿ {total}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}