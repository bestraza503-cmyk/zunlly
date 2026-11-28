'use client'

import Link from 'next/link'
import { createProduct } from '../actions'
import { ArrowLeft, UploadCloud, Package, DollarSign, Layers, Star, ShieldCheck, Tag, X, CheckCircle2 } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function NewProductPage() {
  const [previews, setPreviews] = useState<string[]>([])
  const [files, setFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  // ✅ Naya state: success modal ke liye
  const [showSuccess, setShowSuccess] = useState(false)
  const router = useRouter()

  // ✅ Images add karne ka logic
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = e.target.files
    if (!newFiles || newFiles.length === 0) return

    const combinedFiles = [...files, ...Array.from(newFiles)]
    setFiles(combinedFiles)

    const newPreviews = combinedFiles.map(file => URL.createObjectURL(file))
    setPreviews(newPreviews)

    const dataTransfer = new DataTransfer()
    combinedFiles.forEach(file => dataTransfer.items.add(file))
    if (fileInputRef.current) {
      fileInputRef.current.files = dataTransfer.files
    }
  }

  // ✅ Image remove
  const removeImage = (indexToRemove: number) => {
    const updatedFiles = files.filter((_, index) => index !== indexToRemove)
    setFiles(updatedFiles)

    const updatedPreviews = updatedFiles.map(file => URL.createObjectURL(file))
    setPreviews(updatedPreviews)

    const dataTransfer = new DataTransfer()
    updatedFiles.forEach(file => dataTransfer.items.add(file))
    if (fileInputRef.current) {
      fileInputRef.current.files = dataTransfer.files
    }
  }

  // ✅ FORM SUBMIT HANDLER (naya) — success pe modal dikhata hai
  const handleSubmit = async (formData: FormData) => {
    try {
      await createProduct(formData)
      setShowSuccess(true)   // 🎉 modal open
    } catch (err) {
      console.error(err)
      alert('Kuch masla hua, dobara try karo.')
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin/products" className="text-sm font-semibold text-[#c46c3b] inline-flex items-center gap-1 hover:text-[#a55626] mb-2 transition-colors">
            <ArrowLeft size={16} /> Back to Products
          </Link>
          <h1 className="font-serif text-3xl text-[#3b281c]">List a New Product</h1>
        </div>
      </div>
      
      {/* ✅ action={handleSubmit} kiya (createProduct direct nahi) */}
      <form action={handleSubmit} encType="multipart/form-data" className="grid lg:grid-cols-[1fr_380px] gap-6 items-start">
        
        <div className="space-y-6">
          {/* ... tumhara saara existing form code waisa hi rahega ... */}
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-[#eadfce] space-y-5">
            <h2 className="font-serif text-xl border-b border-[#eadfce] pb-3 mb-4 text-[#3b281c] flex items-center gap-2">
              <Package size={20} className="text-[#c46c3b]"/> Basic Information
            </h2>
            <div>
              <label className="block text-sm font-bold text-[#3b281c] mb-2">Product Title *</label>
              <input required type="text" name="name" placeholder="e.g. ZUNLLY Midnight Oud 100ml" className="w-full border border-[#eadfce] p-3.5 rounded-xl outline-none focus:border-[#c46c3b] focus:ring-2 focus:ring-[#c46c3b]/20 transition-all text-sm" />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#3b281c] mb-2">Description</label>
              <textarea name="description" rows={5} placeholder="Describe your product..." className="w-full border border-[#eadfce] p-3.5 rounded-xl outline-none focus:border-[#c46c3b] focus:ring-2 focus:ring-[#c46c3b]/20 transition-all text-sm resize-y" />
            </div>
          </div>

          {/* ... Specifications, Features sections bhi waisa hi ... */}
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-[#eadfce] space-y-5">
            <h2 className="font-serif text-xl border-b border-[#eadfce] pb-3 mb-4 text-[#3b281c] flex items-center gap-2">
              <Tag size={20} className="text-[#c46c3b]"/> Specifications
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <div><label className="block text-sm font-bold mb-2">Brand</label><input type="text" name="brand" placeholder="e.g. ZUNLLY" className="w-full border p-3.5 rounded-xl" /></div>
              <div><label className="block text-sm font-bold mb-2">Condition</label><select name="condition" className="w-full border p-3.5 rounded-xl bg-white"><option value="New">New</option><option value="Used">Used</option></select></div>
              <div><label className="block text-sm font-bold mb-2">Size</label><input type="text" name="size_ml" placeholder="e.g. 100ml" className="w-full border p-3.5 rounded-xl" /></div>
              <div><label className="block text-sm font-bold mb-2">Notes</label><input type="text" name="fragrance_notes" placeholder="e.g. Oud, Rose" className="w-full border p-3.5 rounded-xl" /></div>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-[#eadfce] space-y-5">
            <h2 className="font-serif text-xl border-b border-[#eadfce] pb-3 mb-4 text-[#3b281c] flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#c46c3b]"/> Features & Policies
            </h2>
            <div>
              <label className="block text-sm font-bold mb-2">Key Features (One per line)</label>
              <textarea name="features" rows={4} placeholder="Long lasting&#10;Premium ingredients" className="w-full border p-3.5 rounded-xl resize-y" />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div><label className="block text-sm font-bold mb-2">Warranty</label><input type="text" name="warranty" placeholder="e.g. No Warranty" className="w-full border p-3.5 rounded-xl" /></div>
              <div><label className="block text-sm font-bold mb-2">Return Policy</label><input type="text" name="return_policy" placeholder="e.g. 7 Days Return" className="w-full border p-3.5 rounded-xl" /></div>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:sticky lg:top-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#eadfce]">
            <h2 className="font-serif text-xl border-b border-[#eadfce] pb-3 mb-4 text-[#3b281c]">Product Images *</h2>
            <div className="border-2 border-dashed border-[#d8d1c5] p-6 text-center rounded-xl bg-[#fbf7f1] hover:bg-[#f8f7f4] transition-colors relative group">
              <input 
                ref={fileInputRef}
                required={previews.length === 0} 
                type="file" 
                name="images" 
                accept="image/*" 
                multiple 
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
              />
              <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform">
                <UploadCloud size={28} className="text-[#c46c3b]" />
              </div>
              <p className="text-sm font-bold text-[#3b281c]">Click to upload images</p>
              <p className="text-xs text-[#8a6b58] mt-1">Multiple images allowed (JPG, PNG)</p>
            </div>

            {previews.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {previews.map((src, i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group/preview">
                    <img src={src} alt={`Preview ${i}`} className="w-full h-full object-cover" />
                    <button 
                      type="button" 
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover/preview:opacity-100 transition-opacity"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#eadfce] space-y-5">
            <h2 className="font-serif text-xl border-b border-[#eadfce] pb-3 mb-4 text-[#3b281c] flex items-center gap-2">
              <DollarSign size={20} className="text-[#c46c3b]"/> Price & Stock
            </h2>
            <div>
              <label className="block text-sm font-bold mb-2">Real Price (PKR) *</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">PKR</span>
                <input required type="number" name="price" placeholder="4500" className="w-full border p-3.5 pl-14 rounded-xl font-semibold" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-5 pt-2 border-t border-[#eadfce]/50">
              <div>
                <label className="block text-sm font-bold mb-2 text-[#c46c3b]">Discounted Price (Optional)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">PKR</span>
                  <input type="number" name="sale_price" placeholder="3500" className="w-full border border-[#c46c3b]/30 p-3.5 pl-14 rounded-xl font-semibold bg-orange-50/30" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-[#c46c3b]">Sale End Date (Optional)</label>
                <input type="datetime-local" name="sale_end_date" className="w-full border border-[#c46c3b]/30 p-3.5 rounded-xl bg-orange-50/30 text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Stock Quantity *</label>
              <input required type="number" name="stock" placeholder="e.g. 50" className="w-full border p-3.5 rounded-xl" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 flex items-center gap-2"><Layers size={16} /> Category</label>
              <select name="category" className="w-full border p-3.5 rounded-xl bg-white">
                <option value="For Him">For Him</option>
                <option value="For Her">For Her</option>
                <option value="Unisex">Unisex</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full bg-[#1d1c1a] text-white py-4 rounded-xl font-bold hover:bg-[#c46c3b] transition-colors shadow-lg flex items-center justify-center gap-2">
            <Star size={18} /> Publish Listing
          </button>
        </div>
      </form>

      {/* ✅ SUCCESS MODAL — Zunlly logo + message */}
      {showSuccess && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-8 md:p-10 max-w-md w-full text-center shadow-2xl animate-[popIn_0.4s_ease]">
            {/* Zunlly Logo */}
            <img 
              src="/logo.png" 
              alt="Zunlly" 
              className="w-28 mx-auto mb-6"
            />

            {/* Success Icon */}
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={36} className="text-green-600" />
            </div>

            <h2 className="font-serif text-2xl text-[#3b281c] mb-2">
              🎉 Your Listing is Live!
            </h2>
            <p className="text-[#8a6b58] text-sm mb-8">
              Aapki listing successfully publish ho gayi hai aur ab live hai.
            </p>

            <button
              onClick={() => {
                setShowSuccess(false)
                router.push('/admin/products')
              }}
              className="w-full bg-[#1d1c1a] text-white py-3.5 rounded-xl font-bold hover:bg-[#c46c3b] transition-colors"
            >
              Great, Thanks!
            </button>
          </div>
        </div>
      )}

      {/* ✅ popIn animation (yahin inline style tag se daal diya) */}
      <style jsx global>{`
        @keyframes popIn {
          0% { transform: scale(0.7); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}