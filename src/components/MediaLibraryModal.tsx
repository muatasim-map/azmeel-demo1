import { useState } from 'react';
import { X, Check, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

interface MediaLibraryModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string, alt: string) => void;
  currentUrl?: string;
}

export function MediaLibraryModal({ open, onClose, onSelect, currentUrl }: MediaLibraryModalProps) {
  const { state } = useStore();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  if (!open) return null;

  const categories = ['All', 'Packages', 'Destinations', 'Banners', 'Services'];
  const filtered = state.media.filter((m) => {
    const matchCat = category === 'All' || m.category === category;
    const matchQ = m.title.toLowerCase().includes(query.toLowerCase()) || m.alt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-[#CBD5E1] shadow-xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">Media Library</h2>
            <p className="text-xs text-[#64748B]">Select an approved travel photograph for this slot.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
            aria-label="Close media library"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search images..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg"
            />
          </div>
          <div className="flex items-center gap-1 bg-[#E2E8F0]/70 p-1 rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat ? 'bg-white text-[#1A438B] shadow-xs' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map((item) => {
            const selected = currentUrl === item.url;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(item.url, item.alt);
                  onClose();
                }}
                className={`group text-left rounded-lg overflow-hidden border transition-all cursor-pointer ${
                  selected ? 'border-[#1A438B] ring-2 ring-[#1A438B]/20' : 'border-[#CBD5E1] hover:border-[#1A438B]'
                }`}
              >
                <div className="relative aspect-[4/3] bg-[#E2E8F0] overflow-hidden">
                  <SmartImage src={item.url} alt={item.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" />
                  {selected && (
                    <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#1A438B] text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <div className="p-2.5 bg-white">
                  <p className="text-xs font-semibold text-[#0F172A] truncate">{item.title}</p>
                  <p className="text-[11px] text-[#64748B] font-mono tabular-nums mt-0.5">
                    {item.category} · {item.dimensions}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
