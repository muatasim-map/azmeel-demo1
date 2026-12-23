import { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Plane,
  Globe,
  Briefcase,
  Users,
  Building2,
  ShieldCheck,
  FileCheck2,
  Ship,
  CarFront,
  Compass,
  CheckCircle2,
  Info,
  MessageCircle,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SmartImage } from '../../components/SmartImage';

const iconMap = {
  plane: Plane,
  globe: Globe,
  briefcase: Briefcase,
  users: Users,
  building: Building2,
  shield: ShieldCheck,
  file: FileCheck2,
  ship: Ship,
  car: CarFront,
  compass: Compass,
};

export function ServiceDetailScreen({ slug }: { slug?: string }) {
  const { state, navigate } = useStore();
  const service =
    state.services.find((s) => s.slug === slug || s.id === slug) ||
    state.services.find((s) => s.slug === 'flights') ||
    state.services[0];

  const [openFaq, setOpenFaq] = useState<string | null>(service.faqs[0]?.id || null);
  const relatedServices = state.services.filter((s) => s.id !== service.id && s.pageActive).slice(0, 4);

  return (
    <div>
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 text-xs text-[#64748B]">
          <button onClick={() => navigate('home')} className="hover:text-[#1A438B] cursor-pointer">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>Travel Services</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0F172A]">{service.name}</span>
        </div>
      </div>

      {/* 01 — Service Promotional Hero Banner */}
      <section className="relative h-[300px] sm:h-[360px] overflow-hidden bg-[#0E2247]">
        <SmartImage src={service.heroImage} alt={service.heroHeadline} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E2247]/92 via-[#0E2247]/70 to-transparent" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center text-white">
          <p className="text-xs font-semibold text-[#F58A27] mb-2">{service.shortTitle}</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-2xl mb-3">
            {service.heroHeadline}
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed mb-6">
            {service.heroSubtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#assistance"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F58A27] hover:bg-[#e07918] text-white text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Speak with {service.name} Desk
            </a>
            <button
              onClick={() => navigate('packages')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-sm font-semibold border border-white/25 transition-colors cursor-pointer"
            >
              Browse Holiday Packages
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* 02 — Brief Service Introduction */}
        <section className="max-w-3xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            {service.introHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{service.introBody}</p>
          {service.editorialNotice && (
            <div className="p-4 rounded-xl bg-[#FFF4EB] border border-[#F58A27]/30 flex items-start gap-3 mt-4">
              <Info className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
              <p className="text-xs text-[#7C2D12] leading-relaxed">{service.editorialNotice}</p>
            </div>
          )}
        </section>

        {/* 03 — Available Service Categories */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-5">
            {service.name} Services We Arrange
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.categories.map((cat) => {
              const Icon = iconMap[cat.icon] || Globe;
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-xl border border-[#CBD5E1] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#EBF1FA] text-[#1A438B] flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A] mb-1.5">{cat.title}</h3>
                    <p className="text-xs text-[#475569] leading-relaxed">{cat.description}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5">
                    {cat.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-1.5 text-xs font-medium text-[#334155]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 04 — Popular Destinations / Service Offerings */}
        {service.offerings.length > 0 && (
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-5">
              {service.offeringsHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.offerings.map((o) => (
                <div key={o.id} className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] bg-[#E2E8F0]">
                    <SmartImage src={o.image} alt={o.title} />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="text-[11px] font-semibold text-[#0E7490] mb-1">{o.meta}</div>
                    <h3 className="text-sm font-bold text-[#0F172A] mb-1.5">{o.title}</h3>
                    <p className="text-xs text-[#475569] leading-relaxed mb-3 flex-1">{o.detail}</p>
                    <div className="pt-2.5 border-t border-[#E2E8F0] text-xs font-bold text-[#1A438B]">
                      {o.priceHint}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 05 — Service-Specific Requirements / Checklist (Live-edited from C06!) */}
        <section className="bg-white rounded-xl border border-[#CBD5E1] p-6 sm:p-8">
          <div className="max-w-2xl mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">{service.checklistHeading}</h2>
            <p className="text-sm text-[#475569] mt-1">{service.checklistDescription}</p>
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {service.checklistItems.map((item) => (
              <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${item.required ? 'text-[#1A438B]' : 'text-[#64748B]'}`} />
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">{item.title}</div>
                    <div className="text-xs text-[#475569] mt-0.5">{item.note}</div>
                  </div>
                </div>
                <div className="text-xs text-[#64748B] whitespace-nowrap pl-7 sm:pl-0">
                  <span>{item.category}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className={item.required ? 'font-bold text-[#1A438B]' : 'font-medium text-[#64748B]'}>
                    {item.required ? 'Required' : 'If applicable'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06 — Simple 3-Step Service Process */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-5">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {service.processSteps.map((st) => (
              <div key={st.step} className="bg-white rounded-xl border border-[#CBD5E1] p-5">
                <div className="font-mono tabular-nums text-xs font-bold text-[#F58A27] mb-2">
                  Step {st.step}
                </div>
                <h3 className="text-base font-bold text-[#0F172A] mb-1.5">{st.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{st.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 08 — FAQs */}
        {service.faqs.length > 0 && (
          <section className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-5">Frequently Asked Questions</h2>
            <div className="space-y-2.5">
              {service.faqs.map((faq) => {
                const open = openFaq === faq.id;
                return (
                  <div key={faq.id} className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(open ? null : faq.id)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F8FAFC]"
                    >
                      <span className="text-sm font-bold text-[#0F172A]">{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 text-[#475569] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 09 — Related Travel Services */}
        <section>
          <h2 className="text-xl font-bold text-[#0F172A] mb-4">Related Travel Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedServices.map((rs) => (
              <button
                key={rs.id}
                onClick={() => navigate('service', rs.slug)}
                className="bg-white rounded-xl border border-[#CBD5E1] p-4 text-left hover:border-[#1A438B] transition-colors flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0F172A] truncate">{rs.name}</div>
                  <div className="text-xs text-[#64748B] truncate">{rs.shortTitle}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#F58A27] shrink-0" />
              </button>
            ))}
          </div>
        </section>

        {/* 10 — Direct Assistance Strip */}
        <section className="bg-[#0E2247] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="text-xl font-bold">Ready to arrange your {service.name.toLowerCase()}?</h2>
            <p className="text-sm text-white/80 mt-1">
              Reach our travel advisors across {state.settings.officeCities}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#assistance" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-sm font-bold transition-colors">
              <MessageCircle className="w-4 h-4" /> WhatsApp Support
            </a>
            <a href="#assistance" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-sm font-semibold font-mono tabular-nums transition-colors">
              <Phone className="w-4 h-4" /> {state.settings.phone}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
