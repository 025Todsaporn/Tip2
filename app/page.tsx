"use client";

import { useState, ChangeEvent } from "react";

// ==========================================
// 1. Component: ฝั่งซ้าย (ฟอร์มรับข้อมูลและปุ่มคำนวณ)
// ==========================================
interface TipFormProps {
  bill: string;
  setBill: (val: string) => void;
  tipPercent: number;
  setTipPercent: (val: number) => void;
  onCalculate: () => void;
}

const TipForm = ({ bill, setBill, tipPercent, setTipPercent, onCalculate }: TipFormProps) => {
  const handleBillChange = (event: ChangeEvent<HTMLInputElement>) => {
    setBill(event.target.value);
  };

  const handleTipClick = () => {
    // ถ้ากด 5% อยู่แล้วให้กลายเป็น 0 (ยกเลิก) ถ้ายังไม่กดให้เป็น 5
    setTipPercent(tipPercent === 5 ? 0 : 5);
  };

  return (
    <div className="flex flex-col gap-10">
      {/* ใส่จำนวนเงิน */}
      <div className="flex items-center gap-6">
        <label className="text-4xl font-bold w-20">bill</label>
        <input
          type="number"
          value={bill}
          onChange={handleBillChange}
          className="flex-1 bg-[#FACC15] text-center text-xl font-bold p-3 border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-600"
        />
      </div>

      {/* กดเลือกให้ Tip 5% */}
      <div className="flex flex-col gap-4">
        <label className="text-4xl font-bold">Tip</label>
        <button
          onClick={handleTipClick}
          className={`w-32 py-4 text-center text-sm font-bold transition-all border border-gray-300 ${
            tipPercent === 5 ? "bg-[#67E8F9] ring-2 ring-blue-400" : "bg-[#A5F3FC] hover:bg-[#67E8F9]"
          }`}
        >
          5%
        </button>
      </div>

      {/* กดปุ่มให้คำนวณเงิน */}
      <button
        onClick={onCalculate}
        className="w-full bg-[#99F6E4] py-4 text-center font-bold text-lg border border-gray-300 hover:bg-[#5EEAD4] transition-colors mt-2"
      >
        Calculate
      </button>
    </div>
  );
};

// ==========================================
// 2. Component: ฝั่งขวา (ส่วนแสดงผลลัพธ์)
// ==========================================
interface TipDisplayProps {
  displayTip: number | string;
  displayTotal: number | string;
}

const TipDisplay = ({ displayTip, displayTotal }: TipDisplayProps) => {
  return (
    <div className="flex flex-col gap-12 pt-2">
      {/* แสดง Tip Total */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-3xl font-bold whitespace-nowrap">Tip Total</span>
        <div className="w-48 bg-[#FBCFE8] text-center text-3xl font-normal p-3 min-h-[60px] flex items-center justify-center border border-gray-300">
          {displayTip !== "" ? displayTip : ""}
        </div>
      </div>

      {/* แสดง Bill Total */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-3xl font-bold whitespace-nowrap">Bill Total</span>
        <div className="w-48 bg-[#FBCFE8] text-center text-3xl font-normal p-3 min-h-[60px] flex items-center justify-center border border-gray-300">
          {displayTotal !== "" ? displayTotal : ""}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. Component หลัก: (หน้า Page คอยควบคุม State ทั้งหมด)
// ==========================================
const IndexPage = () => {
  // State เก็บข้อมูลการพิมพ์และการเลือกทิป
  const [bill, setBill] = useState<string>("");
  const [tipPercent, setTipPercent] = useState<number>(0);
  
  // State เก็บข้อมูลผลลัพธ์ที่จะเอาไปโชว์
  const [displayTip, setDisplayTip] = useState<number | string>("");
  const [displayTotal, setDisplayTotal] = useState<number | string>("");

  // ฟังก์ชันคำนวณ (โยนไปให้ปุ่ม Calculate ใน TipForm ใช้งาน)
  const handleCalculate = () => {
    const billAmount = parseFloat(bill) || 0;
    const calculatedTip = (billAmount * tipPercent) / 100;
    const calculatedTotal = billAmount + calculatedTip;

    setDisplayTip(calculatedTip);
    setDisplayTotal(calculatedTotal);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
      <div className="bg-white p-12 w-full max-w-4xl border-2 border-gray-100 shadow-xl">
        
        <h1 className="text-3xl font-bold text-blue-600 text-center mb-16">
          Tip Calculator
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {/* เรียกใช้งาน Component ย่อย พร้อมส่ง Props */}
          <TipForm 
            bill={bill} 
            setBill={setBill} 
            tipPercent={tipPercent} 
            setTipPercent={setTipPercent} 
            onCalculate={handleCalculate} 
          />
          
          <TipDisplay 
            displayTip={displayTip} 
            displayTotal={displayTotal} 
          />
        </div>

      </div>
    </div>
  );
};

export default IndexPage;