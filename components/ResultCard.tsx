
import React from 'react';
import { ReceiptResultList } from '../types';
import { Store, CreditCard, Calendar } from 'lucide-react';

interface ResultCardProps {
  data: ReceiptResultList;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [storeName, amount, date] = data;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 mt-8 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
        Extraction Result
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-4">
            <Store size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Store Name</p>
            <p className="text-lg font-bold text-slate-700">{storeName || 'Not found'}</p>
          </div>
        </div>

        <div className="flex items-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
          <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mr-4">
            <CreditCard size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Amount</p>
            <p className="text-lg font-bold text-slate-700">
              {amount.toLocaleString()} <span className="text-sm font-normal text-slate-500">KRW</span>
            </p>
          </div>
        </div>

        <div className="flex items-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
          <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mr-4">
            <Calendar size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</p>
            <p className="text-lg font-bold text-slate-700">{date || 'Not found'}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-dashed border-slate-200">
        <p className="text-center text-sm text-slate-400 italic">
          Array Format: <code className="bg-slate-100 px-2 py-1 rounded">["{storeName}", {amount}, "{date}"]</code>
        </p>
      </div>
    </div>
  );
};

export default ResultCard;
