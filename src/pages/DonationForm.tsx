import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, X, Check, ArrowLeft, ImagePlus, Loader2 } from 'lucide-react';
import { useDonations } from '../context/DonationsContext';
import { Donation, DonationCategory, DonationCondition } from '../types';
import { categoryMeta } from '../data/mockData';

type FormData = Omit<Donation, 'id' | 'createdAt' | 'updatedAt' | 'donorId' | 'donorName' | 'status'>;

const defaultForm: FormData = {
  type: 'food',
  title: '',
  description: '',
  quantity: 1,
  quantityUnit: 'items',
  condition: 'good',
  city: '',
  area: '',
  contactPhone: '',
  contactEmail: '',
  image: '',
  tags: [],
};

const unitOptions = ['items', 'kg', 'pieces', 'kits', 'boxes', 'bags', 'liters', 'sets', 'USD', 'books', 'bundles', 'baskets'];

export default function DonationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addDonation, updateDonation, getDonationById } = useDonations();
  const isEdit = !!id;

  const [form, setForm] = useState<FormData>(defaultForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEdit && id) {
      const existing = getDonationById(id);
      if (existing) {
        const { id: _id, createdAt, updatedAt, donorId, donorName, status, ...rest } = existing;
        setForm(rest);
        if (existing.image) setImagePreview(existing.image);
      }
    }
  }, [id]);

  const set = (key: keyof FormData, value: unknown) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (form.quantity <= 0) errs.quantity = 'Quantity must be greater than 0';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.area.trim()) errs.area = 'Area is required';
    if (!form.contactEmail && !form.contactPhone) errs.contactEmail = 'At least one contact method required';
    return errs;
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = ev.target?.result as string;
      setImagePreview(url);
      set('image', url);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    await new Promise(r => setTimeout(r, 800)); // Simulate API
    if (isEdit && id) {
      updateDonation(id, form);
    } else {
      addDonation(form);
    }
    setSaving(false);
    setSaved(true);
    setTimeout(() => navigate('/donor'), 1000);
  };

  const inputCls = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border font-body text-sm text-stone-800 placeholder:text-stone-400 bg-white focus:outline-none focus:ring-2 transition-all duration-200 ${
      errors[field]
        ? 'border-red-300 focus:ring-red-500/20 focus:border-red-400 bg-red-50/30'
        : 'border-stone-200 focus:ring-teal-500/20 focus:border-teal-400 hover:border-stone-300'
    }`;

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-stone-500 hover:text-stone-800 font-body text-sm font-medium mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <h1 className="font-display font-bold text-stone-900 text-3xl">
            {isEdit ? 'Edit Donation' : 'List a Donation'}
          </h1>
          <p className="font-body text-stone-500 text-sm mt-2">
            {isEdit ? 'Update the details of your donation listing.' : 'Share what you have to offer. Your generosity changes lives.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden"
        >
          <div className="p-6 md:p-8 space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block font-body text-sm font-semibold text-stone-700 mb-2">
                Photo <span className="font-normal text-stone-400">(optional)</span>
              </label>
              {imagePreview ? (
                <div className="relative rounded-xl overflow-hidden aspect-video">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    onClick={() => { setImagePreview(null); set('image', ''); }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-full aspect-video rounded-xl border-2 border-dashed border-stone-200 hover:border-teal-400 flex flex-col items-center justify-center gap-3 bg-stone-50 hover:bg-teal-50/50 transition-all group"
                >
                  <ImagePlus className="w-10 h-10 text-stone-300 group-hover:text-teal-400 transition-colors" />
                  <div className="text-center">
                    <p className="font-body text-sm font-medium text-stone-500 group-hover:text-teal-600">Click to upload photo</p>
                    <p className="font-body text-xs text-stone-400">PNG, JPG up to 10MB</p>
                  </div>
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
            </div>

            {/* Category */}
            <div>
              <label className="block font-body text-sm font-semibold text-stone-700 mb-2">Donation Type <span className="text-red-400">*</span></label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {Object.entries(categoryMeta).map(([key, meta]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => set('type', key)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center ${
                      form.type === key
                        ? `border-teal-500 ${meta.bg}`
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <span className="text-xl">{meta.icon}</span>
                    <span className={`font-body text-xs font-medium ${form.type === key ? meta.text : 'text-stone-600'}`}>
                      {meta.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block font-body text-sm font-semibold text-stone-700 mb-2">Title <span className="text-red-400">*</span></label>
              <input
                type="text"
                placeholder="e.g. Winter Clothes Bundle for Family of 4"
                value={form.title}
                onChange={e => set('title', e.target.value)}
                className={inputCls('title')}
              />
              {errors.title && <p className="font-body text-xs text-red-500 mt-1">{errors.title}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="block font-body text-sm font-semibold text-stone-700 mb-2">Description <span className="text-red-400">*</span></label>
              <textarea
                rows={4}
                placeholder="Describe what you're donating, including sizes, quantities, condition, and any other relevant details..."
                value={form.description}
                onChange={e => set('description', e.target.value)}
                className={`${inputCls('description')} resize-none`}
              />
              {errors.description && <p className="font-body text-xs text-red-500 mt-1">{errors.description}</p>}
            </div>

            {/* Quantity + Unit */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-body text-sm font-semibold text-stone-700 mb-2">Quantity <span className="text-red-400">*</span></label>
                <input
                  type="number"
                  min={1}
                  value={form.quantity}
                  onChange={e => set('quantity', parseInt(e.target.value) || 1)}
                  className={inputCls('quantity')}
                />
                {errors.quantity && <p className="font-body text-xs text-red-500 mt-1">{errors.quantity}</p>}
              </div>
              <div>
                <label className="block font-body text-sm font-semibold text-stone-700 mb-2">Unit</label>
                <select
                  value={form.quantityUnit}
                  onChange={e => set('quantityUnit', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 font-body text-sm text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 hover:border-stone-300 transition-all"
                >
                  {unitOptions.map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
            </div>

            {/* Condition */}
            <div>
              <label className="block font-body text-sm font-semibold text-stone-700 mb-2">Condition <span className="text-red-400">*</span></label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['new', 'like-new', 'good', 'fair'] as DonationCondition[]).map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => set('condition', c)}
                    className={`px-3 py-2.5 rounded-xl border-2 text-sm font-body font-medium capitalize transition-all ${
                      form.condition === c
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-stone-200 text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-body text-sm font-semibold text-stone-700 mb-2">City <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. Beirut"
                  value={form.city}
                  onChange={e => set('city', e.target.value)}
                  className={inputCls('city')}
                />
                {errors.city && <p className="font-body text-xs text-red-500 mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="block font-body text-sm font-semibold text-stone-700 mb-2">Area/Neighborhood <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. Hamra"
                  value={form.area}
                  onChange={e => set('area', e.target.value)}
                  className={inputCls('area')}
                />
                {errors.area && <p className="font-body text-xs text-red-500 mt-1">{errors.area}</p>}
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-3">
              <label className="block font-body text-sm font-semibold text-stone-700">Contact <span className="text-red-400">*</span> <span className="font-normal text-stone-400">(at least one)</span></label>
              <input
                type="tel"
                placeholder="Phone number (e.g. +961 70 123 456)"
                value={form.contactPhone || ''}
                onChange={e => set('contactPhone', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 font-body text-sm text-stone-800 placeholder:text-stone-400 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 hover:border-stone-300 transition-all"
              />
              <input
                type="email"
                placeholder="Email address"
                value={form.contactEmail || ''}
                onChange={e => set('contactEmail', e.target.value)}
                className={inputCls('contactEmail')}
              />
              {errors.contactEmail && <p className="font-body text-xs text-red-500">{errors.contactEmail}</p>}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                onClick={handleSubmit}
                disabled={saving || saved}
                className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-body font-semibold text-base transition-all duration-300 ${
                  saved
                    ? 'bg-emerald-500 text-white'
                    : 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-600/20 hover:shadow-teal-600/30 hover:-translate-y-0.5'
                } disabled:cursor-not-allowed`}
              >
                {saving ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Saving…</>
                ) : saved ? (
                  <><Check className="w-5 h-5" /> {isEdit ? 'Updated!' : 'Listed!'}</>
                ) : (
                  <>{isEdit ? 'Update Donation' : 'List Donation'}</>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
