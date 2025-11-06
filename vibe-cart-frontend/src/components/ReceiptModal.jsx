import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ReceiptModal = ({ isOpen, onClose, receipt }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  const handleClose = () => {
    onClose();
    navigate('/');
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen || !receipt) return null;

  const formattedDate = new Date(receipt.timestamp).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-3xl font-bold text-green-600 mb-2">
            Order Confirmed!
          </h2>
          <p className="text-gray-600">Thank you for your purchase</p>
        </div>

        {/* Receipt Details */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Receipt ID</p>
              <p className="font-semibold text-gray-800">{receipt.receiptId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date & Time</p>
              <p className="font-semibold text-gray-800">{formattedDate}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Customer Name</p>
              <p className="font-semibold text-gray-800">{receipt.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-semibold text-gray-800">{receipt.email}</p>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Order Items</h3>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold text-gray-700">
                    Item
                  </th>
                  <th className="text-center p-3 text-sm font-semibold text-gray-700">
                    Qty
                  </th>
                  <th className="text-right p-3 text-sm font-semibold text-gray-700">
                    Price
                  </th>
                  <th className="text-right p-3 text-sm font-semibold text-gray-700">
                    Subtotal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {receipt.items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="p-3 text-gray-800">{item.name}</td>
                    <td className="p-3 text-center text-gray-800">{item.qty}</td>
                    <td className="p-3 text-right text-gray-800">
                      ₹{item.price.toFixed(2)}
                    </td>
                    <td className="p-3 text-right font-semibold text-gray-800">
                      ₹{item.subtotal.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Total */}
        <div className="bg-primary bg-opacity-10 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-gray-800">Total Paid</span>
            <span className="text-3xl font-bold text-primary">
              ₹{receipt.total}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex-1 px-4 py-3 border border-primary text-primary rounded-lg hover:bg-blue-50 transition-colors font-semibold"
          >
            Print Receipt
          </button>
          <button
            onClick={handleClose}
            className="flex-1 px-4 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
