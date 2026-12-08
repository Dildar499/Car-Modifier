import { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Trash2, Plus, RotateCcw, ArrowUpRight, Info } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import { carBrands, carYears } from '../data/cars';
import { estimatorCategories, estimatorMods } from '../data/estimator';
import { formatPrice } from '../utils/format';
import { carImages } from '../data/carImages';
import { serviceService } from '../services/serviceService';
import './BudgetEstimator.css';

export default function BudgetEstimator() {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [category, setCategory] = useState('exterior');
  const [modId, setModId] = useState('');
  const [selected, setSelected] = useState([]);
  const [includeLabor, setIncludeLabor] = useState(true);
  const [serviceOptions, setServiceOptions] = useState([]);

  useEffect(() => {
    let mounted = true;
    serviceService.list().then((data) => {
      if (!mounted) return;
      setServiceOptions((data?.services || []).map((s) => ({ id: s.id || s.slug, name: s.name || s.title, category: s.category || s.categoryKey, price: s.price ?? s.startingPrice ?? 0, labor: 0 })));
    }).catch(() => {
      // keep local estimator mods usable even if service list fails
    });
    return () => { mounted = false; };
  }, []);

  const models = useMemo(() => {
    const found = carBrands.find((b) => b.name === brand);
    return found ? found.models : [];
  }, [brand]);

  const availableMods = useMemo(
    () => {
      const local = estimatorMods.filter((m) => m.category === category);
      const fromServices = serviceOptions.filter((s) => s.category === category).map((s) => ({ ...s, labor: Math.round((s.price || 0) * 0.12), fromService: true }));
      // Merge by id, prefer service-backed price/name
      const map = new Map();
      [...local, ...fromServices].forEach((m) => map.set(m.id, m));
      return Array.from(map.values());
    },
    [category, serviceOptions]
  );

  const handleBrandChange = (value) => { setBrand(value); setModel(''); };
  const handleCategoryChange = (value) => { setCategory(value); setModId(''); };

  const addMod = () => {
    if (!modId) return;
    const mod = availableMods.find((m) => m.id === modId);
    if (!mod) return;
    if (selected.some((s) => s.id === mod.id)) return;
    setSelected((prev) => [...prev, { ...mod, qty: 1 }]);
    setModId('');
  };

  const removeMod = (id) => setSelected((prev) => prev.filter((m) => m.id !== id));
  const updateQty = (id, qty) => {
    const safe = Math.max(1, Math.min(10, Number(qty) || 1));
    setSelected((prev) => prev.map((m) => (m.id === id ? { ...m, qty: safe } : m)));
  };

  const totals = useMemo(() => {
    const parts = selected.reduce((sum, m) => sum + m.price * m.qty, 0);
    const labor = includeLabor ? selected.reduce((sum, m) => sum + m.labor * m.qty, 0) : 0;
    return { parts, labor, total: parts + labor };
  }, [selected, includeLabor]);

  const resetAll = () => { setBrand(''); setModel(''); setYear(''); setCategory('exterior'); setModId(''); setSelected([]); setIncludeLabor(true); };

  return (
    <>
      <PageHero eyebrow="Budget Estimator" title="Plan Your Build" highlight="With Confidence" description="Select your vehicle and the upgrades you're considering to get an estimated budget range. Final pricing is confirmed after inspection." image={carImages.heroCivic} />
      <section className="section section-light">
        <div className="container-custom">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-7">
              <SectionHeading kicker="Build Your Estimate" title="Choose Your" highlight="Upgrades" subtitle="Pick a category, add modifications, and adjust quantities. This tool gives a practical starting estimate." />
              <div className="estimator-panel">
                <div className="estimator-block">
                  <h3 className="estimator-block-title"><span className="estimator-block-num">1</span> Vehicle Details (Optional)</h3>
                  <div className="row g-3">
                    <div className="col-md-4"><label className="form-label-brand" htmlFor="est-brand">Car Brand</label><select id="est-brand" className="form-select-brand" value={brand} onChange={(e) => handleBrandChange(e.target.value)}><option value="">Select brand</option>{carBrands.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}</select></div>
                    <div className="col-md-4"><label className="form-label-brand" htmlFor="est-model">Model</label><select id="est-model" className="form-select-brand" value={model} onChange={(e) => setModel(e.target.value)} disabled={!brand}><option value="">{brand ? 'Select model' : 'Select brand first'}</option>{models.map((m) => <option key={m} value={m}>{m}</option>)}</select></div>
                    <div className="col-md-4"><label className="form-label-brand" htmlFor="est-year">Year</label><select id="est-year" className="form-select-brand" value={year} onChange={(e) => setYear(e.target.value)}><option value="">Select year</option>{carYears().map((y) => <option key={y} value={y}>{y}</option>)}</select></div>
                  </div>
                </div>
                <div className="estimator-block">
                  <h3 className="estimator-block-title"><span className="estimator-block-num">2</span> Add Modifications</h3>
                  <div className="row g-3 align-items-end">
                    <div className="col-md-5"><label className="form-label-brand" htmlFor="est-category">Category</label><select id="est-category" className="form-select-brand" value={category} onChange={(e) => handleCategoryChange(e.target.value)}>{estimatorCategories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</select></div>
                    <div className="col-md-5"><label className="form-label-brand" htmlFor="est-mod">Modification</label><select id="est-mod" className="form-select-brand" value={modId} onChange={(e) => setModId(e.target.value)}><option value="">Select modification</option>{availableMods.map((m) => <option key={m.id} value={m.id}>{m.name} — {formatPrice(m.price)}</option>)}</select></div>
                    <div className="col-md-2"><button type="button" className="btn-brand btn-brand-primary w-100 justify-content-center" onClick={addMod} disabled={!modId}><Plus size={16} /> Add</button></div>
                  </div>
                  <p className="estimator-hint"><Info size={14} /> Prices are estimates and may vary by vehicle model, part brand, and condition.</p>
                </div>
                <div className="estimator-block">
                  <div className="estimator-block-head"><h3 className="estimator-block-title mb-0"><span className="estimator-block-num">3</span> Selected Modifications</h3>{selected.length > 0 && <button type="button" className="estimator-reset" onClick={resetAll}><RotateCcw size={14} /> Reset</button>}</div>
                  {selected.length === 0 ? <div className="estimator-empty"><Calculator size={28} /><p>No modifications added yet. Choose a category and add upgrades to see your estimate.</p></div> : (
                    <div className="estimator-list">
                      {selected.map((item) => (
                        <div className="estimator-item" key={item.id}>
                          <div className="estimator-item-info"><h4 className="estimator-item-name">{item.name}</h4><p className="estimator-item-meta">{formatPrice(item.price)} parts {includeLabor && <span>+ {formatPrice(item.labor)} labor</span>}</p></div>
                          <div className="estimator-item-controls"><label className="estimator-qty-label">Qty<input type="number" min="1" max="10" value={item.qty} onChange={(e) => updateQty(item.id, e.target.value)} className="estimator-qty" /></label><div className="estimator-item-total">{formatPrice((item.price + (includeLabor ? item.labor : 0)) * item.qty)}</div><button type="button" className="estimator-remove" aria-label={`Remove ${item.name}`} onClick={() => removeMod(item.id)}><Trash2 size={16} /></button></div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <aside className="estimator-summary">
                <p className="estimator-summary-kicker">Estimated Total</p>
                <div className="estimator-summary-total">{formatPrice(totals.total)}</div>
                <p className="estimator-summary-note">Indicative estimate only. Final quote is provided after vehicle inspection.</p>
                <div className="estimator-summary-rows">
                  <div className="estimator-summary-row"><span>Parts & upgrades</span><strong>{formatPrice(totals.parts)}</strong></div>
                  <div className="estimator-summary-row"><span>Estimated labor</span><strong>{includeLabor ? formatPrice(totals.labor) : 'Excluded'}</strong></div>
                  <div className="estimator-summary-row total"><span>Total estimate</span><strong>{formatPrice(totals.total)}</strong></div>
                </div>
                <label className="estimator-labor-toggle"><input type="checkbox" checked={includeLabor} onChange={(e) => setIncludeLabor(e.target.checked)} /><span>Include estimated labor charges</span></label>
                <div className="estimator-vehicle">
                  <p className="estimator-vehicle-label">Vehicle</p>
                  <p className="estimator-vehicle-value">{brand ? `${brand} ${model || ''} ${year || ''}`.trim() : 'Not specified (optional)'}</p>
                </div>
                <Link to="/book-appointment" className="btn-brand btn-brand-primary w-100 justify-content-center">Book an Appointment <ArrowUpRight size={18} /></Link>
                <p className="estimator-disclaimer">*This calculator provides an approximate budget for planning purposes. Prices vary based on vehicle condition, model year, part brand/quality, and customization requirements. Taxes and additional repairs are not included unless stated.</p>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
