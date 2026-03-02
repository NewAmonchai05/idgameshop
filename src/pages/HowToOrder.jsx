import React from "react";
import { CheckIcon } from "../components/Icons";

export default function HowToOrder({ onNav }) {
  return (
    <div className="container mx-auto py-8">
      <h2 className="text-3xl font-semibold text-accent mb-6">วิธีการสั่งซื้อ</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-4 neon-border rounded text-center">
          <h3 className="text-xl font-semibold mb-2">1. เลือกสินค้า</h3>
          <p className="text-sm mb-4">
            เลือกสินค้าที่คุณต้องการและเพิ่มไปยังตะกร้าสินค้า
          </p>
          <button
            onClick={(e) => onNav(e, "all-products")}
            className="btn-cyber px-4 py-2"
          >
            ดูสินค้าทั้งหมด
          </button>
        </div>
        <div className="p-4 neon-border rounded text-center">
          <h3 className="text-xl font-semibold mb-2">2. สั่งซื้อและชำระเงิน</h3>
          <p className="text-sm mb-4">
            เลือกช่องทางชำระเงินที่คุณสะดวก เช่น QR, พร้อมเพย์ หรือบัตรเครดิต
          </p>
          <button className="btn-cyber px-4 py-2">ตะกร้าสินค้า</button>
        </div>
        <div className="p-4 neon-border rounded text-center">
          <h3 className="text-xl font-semibold mb-2">3. รับสินค้าทันที</h3>
          <p className="text-sm mb-4">
            แอดมินจะส่งสินค้าให้โดยตรงทันทีผ่านอีเมลหรือช่องทางที่ให้ไว้ 
          </p>
          <button className="btn-cyber px-4 py-2">คำสั่งซื้อ</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-900/20 neon-border p-4 rounded">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">📩</span>
            <div>
              <div className="font-semibold">การรับสินค้า</div>
              <div className="text-sm text-gray-400">วิธีการรับข้อมูลและจัดการบัญชีเกมของคุณ</div>
            </div>
          </div>
          <ul className="space-y-3">
            <li className="flex gap-2">
              <CheckIcon />
              <div>
                <strong>ตรวจสอบอีเมลของคุณ</strong>
                <p className="text-sm">ข้อมูลสินค้าเช่น โค้ด หรือรหัสผ่านเกม จะถูกส่งไปยังอีเมลที่คุณลงทะเบียนไว้</p>
              </div>
            </li>
          
            <li className="flex gap-2">
              <CheckIcon />
              <div>
                <strong>ติดต่อฝ่ายสนับสนุน</strong>
                <p className="text-sm">หากคุณไม่ได้รับข้อมูลบัญชีเกมภายใน 5 นาที กรุณาติดต่อแอดมินของเรา</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="bg-gray-900/20 neon-border p-4 rounded">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">🛡️</span>
            <div>
              <div className="font-semibold">การรับประกันสินค้า</div>
              <div className="text-sm text-gray-400">นโยบายการรับประกันและเงื่อนไขการคืนเงิน</div>
            </div>
          </div>
          <ul className="space-y-3">
            <li className="flex gap-2">
              <CheckIcon />
              <div>
                <strong>การรับประกัน 30 วัน</strong>
                <p className="text-sm">สินค้าทุกรายการมีการรับประกัน 30 วัน หากมีปัญหาการใช้งาน</p>
              </div>
            </li>
            <li className="flex gap-2">
              <CheckIcon />
              <div>
                <strong>กรณีคืนเงิน</strong>
                <p className="text-sm">หากเราไม่สามารถแก้ไขปัญหาได้ คุณมีสิทธิ์ขอเงินเต็มจำนวน</p>
              </div>
            </li>
            <li className="flex gap-2">
              <CheckIcon />
              <div>
                <strong>ข้อจำกัดการคืนเงิน</strong>
                <p className="text-sm">ไม่มีหลักฐานการสั่งซื้อ หรือมีความพยายามขายบัญชีให้บุคคลที่สาม</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}