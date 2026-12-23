import { useState } from 'react';
import {
  Plus,
  Trash2,
  ExternalLink,
  Send,
  Info,
  Image as ImageIcon,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StatusLabel } from '../../components/StatusText';
import { SmartImage } from '../../components/SmartImage';
import { MediaLibraryModal } from '../../components/MediaLibraryModal';

type PageSection = 'checklist' | 'hero' | 'intro' | 'faqs' | 'seo';

export function CmsPageEditorScreen({ serviceId }: { serviceId?: string }) {
  const { state, updateService, navigate, publishAllChanges, notify } = useStore();
  const service =
    state.services.find((s) => s.id === serviceId || s.slug === serviceId) ||
    state.services.find((s) => s.slug === 'visa-assistance') ||
    state.services[0];

  const [section, setSection] = useState<PageSection>('checklist');
  const [mediaOpen, setMediaOpen] = useState(false);

  const addChecklistItem = () => {
    updateService({
      ...service,
      status: 'Unpublished Changes',
      checklistItems: [
        ...service.checklistItems,
        {
          id: `chk-${Date.now()}`,
          title: 'New Supporting Document',
          category: 'General',
          required: false,
          note: 'Add guidance note for travellers preparing their file.',
        },
      ],
    });
    notify('Added checklist item.');
  };

  const addFaq = () => {
    updateService({
      ...service,
      status: 'Unpublished Changes',
      faqs: [
        ...service.faqs,
        {
          id: `faq-${Date.now()}`,
          question: 'New frequently asked question?',
          answer: 'Write a clear, concise answer for travellers.',
        },
      ],
    });
  };

  const navItems: { id: PageSection; label: string; count?: string }[] = [
    { id: 'checklist', label: 'Document Information', count: String(service.checklistItems.length) },
    { id: 'hero', label: 'Hero Banner' },
    { id: 'intro', label: 'Service Introduction' },
    { id: 'faqs', label: 'Frequently Asked Questions', count: String(service.faqs.length) },
    { id: 'seo', label: 'SEO & Publication' },
  ];

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#F4F6FA]">
      <header className="h-14 bg-white border-b border-[#CBD5E1] px-5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-base font-bold text-[#0F172A] truncate">
            {service.name} — Page Content Editor
          </h1>
          <StatusLabel status={service.status} />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={service.id}
            onChange={(e) => navigate('cms-page-editor', e.target.value)}
            className="hidden md:block text-xs font-semibold bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-2.5 py-1.5"
          >
            {state.services.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <button
            onClick={() => navigate('service', service.slug)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Live Page
          </button>
          <button
            onClick={publishAllChanges}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#1A438B] hover:bg-[#0E2247] rounded-lg cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> Publish
          </button>
        </div>
      </header>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Panel: Page Structure */}
        <aside className="lg:col-span-3 bg-white border-r border-[#CBD5E1] p-3 overflow-y-auto space-y-1">
          <div className="px-2.5 py-1.5 text-[11px] font-semibold text-[#64748B]">Page Structure</div>
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => setSection(n.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer ${
                section === n.id ? 'bg-[#EBF1FA] text-[#1A438B]' : 'text-[#334155] hover:bg-[#F4F6FA]'
              }`}
            >
              <span>{n.label}</span>
              {n.count && <span className="font-mono tabular-nums text-[11px] opacity-75">{n.count}</span>}
            </button>
          ))}
        </aside>

        {/* Center Panel: Active Editor */}
        <section className="lg:col-span-6 overflow-y-auto p-5 sm:p-6 space-y-5">
          {section === 'checklist' && (
            <>
              <div className="p-4 rounded-xl bg-[#FFF4EB] border border-[#F58A27]/35 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <p className="text-xs text-[#7C2D12] leading-relaxed">
                  Editorial notice: Clearly clarify that visa approvals and timelines depend on embassy decisions.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Section Heading</label>
                  <input
                    type="text"
                    value={service.checklistHeading}
                    onChange={(e) => updateService({ ...service, checklistHeading: e.target.value, status: 'Unpublished Changes' })}
                    className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Supporting Description</label>
                  <textarea
                    rows={2}
                    value={service.checklistDescription}
                    onChange={(e) => updateService({ ...service, checklistDescription: e.target.value, status: 'Unpublished Changes' })}
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#0F172A]">Structured Document Checklist Items</h2>
                  <button
                    onClick={addChecklistItem}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-[#1A438B] rounded-lg cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Item
                  </button>
                </div>

                {service.checklistItems.map((item, idx) => (
                  <div key={item.id} className="bg-white rounded-xl border border-[#CBD5E1] p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const next = [...service.checklistItems];
                          next[idx] = { ...item, title: e.target.value };
                          updateService({ ...service, checklistItems: next, status: 'Unpublished Changes' });
                        }}
                        className="flex-1 px-3 py-1.5 text-xs font-bold bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                      />
                      <button
                        onClick={() =>
                          updateService({
                            ...service,
                            checklistItems: service.checklistItems.filter((x) => x.id !== item.id),
                            status: 'Unpublished Changes',
                          })
                        }
                        className="p-1.5 text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                        aria-label="Delete item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={item.category}
                        onChange={(e) => {
                          const next = [...service.checklistItems];
                          next[idx] = { ...item, category: e.target.value };
                          updateService({ ...service, checklistItems: next, status: 'Unpublished Changes' });
                        }}
                        className="px-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                        placeholder="Category"
                      />
                      <label className="flex items-center gap-2 text-xs font-semibold text-[#334155]">
                        <input
                          type="checkbox"
                          checked={item.required}
                          onChange={(e) => {
                            const next = [...service.checklistItems];
                            next[idx] = { ...item, required: e.target.checked };
                            updateService({ ...service, checklistItems: next, status: 'Unpublished Changes' });
                          }}
                          className="accent-[#1A438B]"
                        />
                        Required Document
                      </label>
                    </div>
                    <textarea
                      rows={2}
                      value={item.note}
                      onChange={(e) => {
                        const next = [...service.checklistItems];
                        next[idx] = { ...item, note: e.target.value };
                        updateService({ ...service, checklistItems: next, status: 'Unpublished Changes' });
                      }}
                      className="w-full px-3 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {section === 'hero' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0F172A]">Hero Banner</h2>
                <button
                  onClick={() => setMediaOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] rounded-lg cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" /> Change Banner
                </button>
              </div>
              <div className="aspect-[16/7] rounded-xl overflow-hidden bg-[#E2E8F0]">
                <SmartImage src={service.heroImage} alt={service.heroHeadline} />
              </div>
              <input
                type="text"
                value={service.heroHeadline}
                onChange={(e) => updateService({ ...service, heroHeadline: e.target.value, status: 'Unpublished Changes' })}
                className="w-full px-3 py-2 text-sm font-bold bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              />
              <textarea
                rows={3}
                value={service.heroSubtitle}
                onChange={(e) => updateService({ ...service, heroSubtitle: e.target.value, status: 'Unpublished Changes' })}
                className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              />
            </div>
          )}

          {section === 'intro' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">Service Introduction</h2>
              <input
                type="text"
                value={service.introHeading}
                onChange={(e) => updateService({ ...service, introHeading: e.target.value, status: 'Unpublished Changes' })}
                className="w-full px-3 py-2 text-sm font-bold bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              />
              <textarea
                rows={4}
                value={service.introBody}
                onChange={(e) => updateService({ ...service, introBody: e.target.value, status: 'Unpublished Changes' })}
                className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              />
            </div>
          )}

          {section === 'faqs' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0F172A]">Frequently Asked Questions</h2>
                <button
                  onClick={addFaq}
                  className="px-3 py-1.5 text-xs font-bold text-white bg-[#1A438B] rounded-lg cursor-pointer"
                >
                  + Add FAQ
                </button>
              </div>
              {service.faqs.map((faq, idx) => (
                <div key={faq.id} className="bg-white rounded-xl border border-[#CBD5E1] p-4 space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => {
                        const next = [...service.faqs];
                        next[idx] = { ...faq, question: e.target.value };
                        updateService({ ...service, faqs: next, status: 'Unpublished Changes' });
                      }}
                      className="flex-1 px-3 py-1.5 text-xs font-bold bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                    <button
                      onClick={() => updateService({ ...service, faqs: service.faqs.filter((f) => f.id !== faq.id), status: 'Unpublished Changes' })}
                      className="p-1.5 text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const next = [...service.faqs];
                      next[idx] = { ...faq, answer: e.target.value };
                      updateService({ ...service, faqs: next, status: 'Unpublished Changes' });
                    }}
                    className="w-full px-3 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
              ))}
            </div>
          )}

          {section === 'seo' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">SEO & Publication</h2>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">SEO Title</label>
                <input
                  type="text"
                  value={service.seoTitle}
                  onChange={(e) => updateService({ ...service, seoTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Meta Description</label>
                <textarea
                  rows={3}
                  value={service.seoDescription}
                  onChange={(e) => updateService({ ...service, seoDescription: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                />
              </div>
            </div>
          )}
        </section>

        {/* Right Panel: Live Reference Summary */}
        <aside className="lg:col-span-3 bg-white border-l border-[#CBD5E1] p-4 overflow-y-auto space-y-4">
          <div className="text-xs font-bold text-[#0F172A]">Supporting Page Preview</div>
          <div className="rounded-xl border border-[#CBD5E1] overflow-hidden">
            <div className="aspect-[16/10] bg-[#E2E8F0]">
              <SmartImage src={service.heroImage} alt={service.name} />
            </div>
            <div className="p-3.5 space-y-1">
              <div className="text-[11px] text-[#0E7490] font-semibold">/services/{service.slug}</div>
              <div className="text-sm font-bold text-[#0F172A]">{service.heroHeadline}</div>
              <div className="text-xs text-[#64748B] font-mono tabular-nums pt-1">
                {service.checklistItems.length} checklist items · {service.faqs.length} FAQs
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate('service', service.slug)}
            className="w-full px-3 py-2 text-xs font-bold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg cursor-pointer"
          >
            Inspect Live Service Page →
          </button>
        </aside>
      </div>

      <MediaLibraryModal
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        currentUrl={service.heroImage}
        onSelect={(url) => {
          updateService({ ...service, heroImage: url, status: 'Unpublished Changes' });
          notify('Service banner updated.');
        }}
      />
    </div>
  );
}
