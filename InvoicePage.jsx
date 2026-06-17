import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Printer, ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";

// ================= UTILITIES =================
// Indian Numbering System (Rupees to Words)
const numberToWords = (num) => {
  const amount = Math.floor(num); // Strip decimals for the main text
  if (amount === 0) return 'Zero Only';
  if (amount > 999999999) return 'Amount too large';

  const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  
  const n = ('000000000' + amount).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return '';

  let str = '';
  str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + ' Crore ' : '';
  str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + ' Lakh ' : '';
  str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + ' Thousand ' : '';
  str += (n[4] != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + ' Hundred ' : '';
  str += (n[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) : '';
  
  return str.trim() + ' Only';
};

const InvoicePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const componentRef = useRef();

  // ================= DYNAMIC DATA INTERCEPTOR =================
  // Pulls live calculations from the router wizard state payload if active
  const routerState = location.state || {};
  
  const rawItems = routerState.items || routerState.billItems || [
    { id: 1, productName: "175ML+20ML CNO 120/-", quantity: 2, price: 103.90, scheme: 0, special: 14.55, total: 202.91 },
    { id: 2, productName: "5G ENO REGULAR 270(9) MRP(5%)", quantity: 30, price: 7.14, scheme: 0, special: 0.00, total: 224.92 },
  ];

  const grandTotalComputed = Number(routerState.grandTotal || 428.00);

  const invoiceData = {
    invoiceNo: routerState.invoiceNo || `SK/${Math.floor(1000 + Math.random() * 9000)}`,
    date: routerState.date || new Date().toLocaleDateString("en-IN"),
    time: new Date().toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    salesMan: "1 HITESH",
    customer: {
      name: routerState.customerName || "COUNTER CASH",
      address: routerState.customerPhone ? `Contact: ${routerState.customerPhone}` : "NAVYUG VIDHYALAY PBR..",
      city: "PORBANDAR - 360575",
      foodLic: "10717018000087",
    },
    items: rawItems,
    summary: {
      totalQty: rawItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
      subTotal: grandTotalComputed,
      roundOff: 0.00,
      grandTotal: grandTotalComputed,
      totalInWords: routerState.totalInWords || numberToWords(grandTotalComputed) // Automatically converts total to words
    }
  };

  // ================= NATIVE PROTOCOL PRINT HOOK =================
  const handlePrint = useReactToPrint({
    contentRef: () => componentRef.current,
    documentTitle: `Lakhani_Invoice_${invoiceData.invoiceNo}`,
    onAfterPrint: () => toast.success("Invoice successfully processed!"),
  });

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-10">
      
      {/* ================= CONTROLS HEAD PANEL ================= */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-bold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded-lg px-2 py-1"
        >
          <ArrowLeft size={20} /> Back
        </button>
        <button 
          onClick={handlePrint}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 active:scale-[0.98] transition-all shadow-xl shadow-blue-500/10 outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
        >
          <Printer size={20} /> Print Invoice
        </button>
      </div>

      {/* ================= INVOICE PAPER SHEET CONTAINER ================= */}
      <div className="max-w-4xl mx-auto bg-white p-1 print:p-0 shadow-2xl print:shadow-none border border-slate-200 print:border-none">
        <div 
          ref={componentRef}
          className="bg-white border border-black p-4 text-slate-900 font-sans"
          style={{ minHeight: '297mm' }} // Enforces accurate physical page layouts
        >
          
          {/* Company Brand Header */}
          <div className="text-center border-b border-black pb-3 mb-2 select-none">
            <h1 className="text-3xl font-black tracking-widest uppercase">LAKHANI SALES CORPORATION</h1>
            <p className="text-[10px] font-bold mt-1 text-slate-700 print:text-black">
              HATHI TAKI, KHAK CHOWK, PBR-360575 — CONT: 2215471 / 9429321002 — FSSAI NO: 10717018000087
            </p>
          </div>

          {/* Sub Header Status Row */}
          <div className="grid grid-cols-3 border-b border-black text-[11px] font-black uppercase tracking-wider mb-3 select-none py-0.5 bg-slate-50 print:bg-transparent">
            <div className="px-2">Cash Memo</div>
            <div className="text-center tracking-[0.2em] font-extrabold">Tax Invoice</div>
            <div className="text-right px-2">Original copy</div>
          </div>

          {/* Metadata Grid Splits */}
          <div className="grid grid-cols-12 border-b border-black mb-3">
            {/* Customer Information Column */}
            <div className="col-span-7 border-r border-black p-2 text-xs leading-relaxed">
              <div className="flex gap-2">
                <span className="font-bold text-slate-500 print:text-black whitespace-nowrap select-none">M/s. :</span>
                <div>
                  <h2 className="font-black text-sm uppercase tracking-wide">{invoiceData.customer.name}</h2>
                  <p className="text-slate-600 print:text-black font-medium mt-0.5">{invoiceData.customer.address}</p>
                  <p className="font-bold text-slate-800 print:text-black">{invoiceData.customer.city}</p>
                  <p className="text-[11px] text-slate-500 print:text-black font-medium mt-1">
                    FOOD LIC. NO.: {invoiceData.customer.foodLic}
                  </p>
                </div>
              </div>
            </div>

            {/* Invoice Specific Timestamps Column */}
            <div className="col-span-5 p-2 text-xs font-bold leading-loose">
              <div className="grid grid-cols-5 gap-y-0.5">
                <span className="col-span-2 text-slate-400 print:text-black select-none">Invoice No.</span> 
                <span className="col-span-3 font-black">: {invoiceData.invoiceNo}</span>
                
                <span className="col-span-2 text-slate-400 print:text-black select-none">Date</span> 
                <span className="col-span-3">: {invoiceData.date}</span>
                
                <span className="col-span-2 text-slate-400 print:text-black select-none">Sales Representative</span> 
                <span className="col-span-3 uppercase text-[11px]">: {invoiceData.salesMan}</span>
                
                <span className="col-span-2 text-slate-400 print:text-black select-none">Timestamp</span> 
                <span className="col-span-3">: {invoiceData.time}</span>
              </div>
            </div>
          </div>

          {/* ================= DATA GRID SHEET TABLE ================= */}
          <table className="w-full text-[11px] border-collapse">
            <thead>
              <tr className="border-b border-black font-black uppercase text-slate-600 print:text-black bg-slate-50 print:bg-transparent select-none">
                <th className="border-r border-black w-8 py-1.5 text-center">Sr.</th>
                <th className="border-r border-black text-left px-3 py-1.5">Product Identification Name</th>
                <th className="border-r border-black w-12 py-1.5 text-center">Qty</th>
                <th className="border-r border-black w-18 py-1.5 text-right px-2">Rate</th>
                <th className="border-r border-black w-16 py-1.5 text-right px-2">Scheme</th>
                <th className="border-r border-black w-16 py-1.5 text-right px-2">Special</th>
                <th className="w-24 py-1.5 text-right px-3">Net Amount</th>
              </tr>
            </thead>
            
            <tbody>
              {invoiceData.items.map((item, index) => {
                const itemRate = Number(item.price || item.rate || 0);
                const itemScheme = Number(item.scheme || 0);
                const itemSpecial = Number(item.special || 0);
                const itemTotal = Number(item.total || (itemRate * (item.quantity || 1)));

                return (
                  <tr key={item.id || index} className="h-7 border-b border-slate-100 print:border-none font-medium">
                    <td className="border-r border-black text-center text-slate-400 print:text-black select-none">{index + 1}</td>
                    <td className="border-r border-black px-3 uppercase font-semibold tracking-wide">{item.productName || item.name}</td>
                    <td className="border-r border-black text-center font-bold">{item.quantity || item.qty}</td>
                    <td className="border-r border-black text-right px-2">{itemRate.toFixed(2)}</td>
                    <td className="border-r border-black text-right px-2">{itemScheme.toFixed(2)}</td>
                    <td className="border-r border-black text-right px-2">{itemSpecial.toFixed(2)}</td>
                    <td className="text-right px-3 font-black text-slate-900 print:text-black">{itemTotal.toFixed(2)}</td>
                  </tr>
                );
              })}
              
              {/* Context Padding Row Blanks to Enforce Consistent Box Height Shapes */}
              {[...Array(Math.max(1, 12 - invoiceData.items.length))].map((_, i) => (
                <tr key={`empty-padding-${i}`} className="h-7 select-none">
                  <td className="border-r border-black"></td>
                  <td className="border-r border-black"></td>
                  <td className="border-r border-black"></td>
                  <td className="border-r border-black"></td>
                  <td className="border-r border-black"></td>
                  <td className="border-r border-black"></td>
                  <td></td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Aggregate Total Summary Strip */}
          <div className="grid grid-cols-12 border-t border-b border-black font-bold text-xs bg-slate-50 print:bg-transparent select-none py-1">
            <div className="col-span-3 border-r border-black px-2 flex items-center">
              Total Units Volume: {invoiceData.summary.totalQty}
            </div>
            <div className="col-span-7 text-center uppercase tracking-widest font-black flex items-center justify-center">
              Subtotal Balance
            </div>
            <div className="col-span-2 text-right px-3 font-black text-sm">
              ₹ {invoiceData.summary.subTotal.toFixed(2)}
            </div>
          </div>

          {/* Downstream Legalities Summary Section */}
          <div className="grid grid-cols-12 items-stretch">
            <div className="col-span-8 border-r border-black p-3 text-[11px] space-y-3">
              <div className="italic leading-relaxed">
                <span className="font-bold not-italic text-slate-500 print:text-black select-none">Bill Value (In Words) : </span> 
                <span className="font-semibold uppercase tracking-wide text-slate-800 print:text-black">{invoiceData.summary.totalInWords}</span>
              </div>
              <div className="pt-6 font-bold text-slate-400 print:text-black select-none text-[10px]">
                * Subject to 'PORBANDAR' Jurisdiction validation terms only.
              </div>
            </div>
            
            <div className="col-span-4 p-3 text-xs font-bold flex flex-col justify-between space-y-2">
              <div className="flex justify-between select-none text-slate-500 print:text-black">
                <span>Round Off Delta</span>
                <span className="font-mono">{invoiceData.summary.roundOff.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-black border-t border-black pt-2 bg-slate-50 print:bg-transparent p-1.5 rounded-lg">
                <span className="uppercase tracking-wider select-none text-xs flex items-center">Grand Total</span>
                <span className="text-lg tracking-tight">₹ {invoiceData.summary.grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Authorized Signature Brand Block */}
          <div className="mt-16 flex justify-end text-[11px] font-black px-3 select-none">
            <div className="text-center border-t border-slate-300 print:border-black pt-8 w-64 uppercase tracking-wider text-slate-700 print:text-black">
              Authorized Signatory for <br />
              <span className="font-black text-xs block mt-1 text-slate-900 print:text-black">Lakhani Sales Corporation</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default InvoicePage;