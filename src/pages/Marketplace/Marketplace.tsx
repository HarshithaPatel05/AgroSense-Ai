import { Search, Filter, MapPin, Package, Tag, ShoppingCart, Plus, Loader2, X, ShieldCheck } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import type { CropListing } from '../../hooks/useMarketplace';
import { useMarketplace } from '../../hooks/useMarketplace';
import { useForm } from 'react-hook-form';
import { FileUpload } from '../../components/FileUpload';
import { OrderPaymentModal } from '../../components/OrderPaymentModal';


const MOCK_CROPS: CropListing[] = [
  {
    id: "1",
    name: "Organic Basmati Rice",
    price: "₹85/kg",
    quantity: "500kg",
    location: "Punjab",
    category: "Grains",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800&auto=format&fit=crop",
    seller: "Karan Singh"
  },
  {
    id: "2",
    name: "Red Tomatoes",
    price: "₹35/kg",
    quantity: "200kg",
    location: "Karnataka",
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1518977676601-b53f02ac6d31?q=80&w=800&auto=format&fit=crop",
    seller: "Lakshmi Rao"
  },
  {
    id: "3",
    name: "Golden Wheat",
    price: "₹45/kg",
    quantity: "1200kg",
    location: "Haryana",
    category: "Grains",
    image: "https://images.unsplash.com/photo-1542750244-79fa2d9c49ca?q=80&w=800&auto=format&fit=crop",
    seller: "Rahul Sharma"
  },
  {
    id: "4",
    name: "Alphonso Mangoes",
    price: "₹120/kg",
    quantity: "50kg",
    location: "Maharashtra",
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1553334866-9159306b7095?q=80&w=800&auto=format&fit=crop",
    seller: "Prashant Patil"
  },
];

export default function Marketplace() {
  const { listingsQuery, addListingMutation } = useMarketplace();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [showAddForm, setShowAddForm] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<CropListing | null>(null);
  
  const { register, handleSubmit, reset } = useForm();


  const onSubmit = (data: any) => {
    addListingMutation.mutate({
      name: data.name,
      price: `₹${data.price}/kg`,
      quantity: `${data.quantity}kg`,
      location: data.location,
      category: data.category,
      image: uploadedImageUrl || 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop',
      seller: 'Current User', 
    }, {
      onSuccess: () => {
        reset();
        setShowAddForm(false);
        setUploadedImageUrl(null);
      }
    });
  };

  const listings = (listingsQuery.data && listingsQuery.data.length > 0) 
    ? [...listingsQuery.data, ...MOCK_CROPS] 
    : MOCK_CROPS;

  const filteredListings = listings.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          crop.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'All Categories' || crop.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-sage-900">Crop Marketplace</h1>
          <p className="text-sage-500 mt-1">Connect with buyers and sellers directly. No middlemen.</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} className="gap-2 shadow-premium">
          {showAddForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showAddForm ? 'Cancel Listing' : 'List My Crop'}
        </Button>
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Card className="border-primary-100 bg-primary-50/10">
              <h2 className="text-xl font-bold text-sage-900 mb-6">List Your Crop</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Crop Name</label>
                  <input 
                    {...register('name', { required: true })}
                    placeholder="e.g. Organic Basmati Rice" 
                    className="w-full px-4 py-3 bg-white border border-sage-100 rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Category</label>
                  <select 
                    {...register('category', { required: true })}
                    className="w-full px-4 py-3 bg-white border border-sage-100 rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  >
                    <option>Grains</option>
                    <option>Vegetables</option>
                    <option>Fruits</option>
                    <option>Spices</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Price (₹ per kg)</label>
                  <input 
                    {...register('price', { required: true })}
                    type="number"
                    placeholder="85" 
                    className="w-full px-4 py-3 bg-white border border-sage-100 rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Quantity (kg)</label>
                  <input 
                    {...register('quantity', { required: true })}
                    type="number"
                    placeholder="500" 
                    className="w-full px-4 py-3 bg-white border border-sage-100 rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Location</label>
                  <input 
                    {...register('location', { required: true })}
                    placeholder="e.g. Punjab" 
                    className="w-full px-4 py-3 bg-white border border-sage-100 rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
                <div className="lg:col-span-3">
                  <FileUpload 
                    bucket="crop-images" 
                    label="Crop Photograph" 
                    onUploadComplete={(url) => setUploadedImageUrl(url)}
                  />
                </div>
                <div className="flex items-end lg:col-span-3">
                  <Button disabled={addListingMutation.isPending} className="w-full py-3 h-[46px]">
                    {addListingMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Publish Listing'}
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Card className="flex flex-col md:flex-row gap-4 items-center border-primary-50">
        <div className="flex-1 relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
          <input 
            type="text" 
            placeholder="Search crops, regions, or categories..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm placeholder:text-sage-400"
          />
        </div>
        <div className="flex w-full md:w-auto gap-3">
          <button className="flex items-center gap-2 px-4 py-3 bg-white border border-sage-200 rounded-xl text-sm font-medium hover:bg-sage-50 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 md:w-40 px-4 py-3 bg-white border border-sage-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-primary-100"
          >
            <option>All Categories</option>
            <option>Grains</option>
            <option>Vegetables</option>
            <option>Fruits</option>
            <option>Spices</option>
          </select>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {listingsQuery.isLoading && listings.length === 0 ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="h-[380px] bg-sage-50 rounded-3xl animate-pulse" />
            ))
          ) : (
            filteredListings.map((crop, idx) => (
              <motion.div
                key={crop.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Card padding="none" className="group overflow-hidden hover:border-primary-200 transition-all hover:shadow-premium h-full flex flex-col">
                  <div className="relative aspect-video overflow-hidden shrink-0">
                    <img 
                      src={crop.image} 
                      alt={crop.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-black text-primary-700 shadow-sm uppercase tracking-widest">
                        {crop.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center gap-1 bg-emerald-500 text-white px-2 py-1 rounded-lg text-[10px] font-black shadow-lg">
                        <ShieldCheck className="w-3 h-3" /> TRUST 98%
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-5 space-y-4 flex-1 flex flex-col">
                    <div>
                      <h3 className="text-lg font-bold text-sage-900 group-hover:text-primary-700 transition-colors line-clamp-1">{crop.name}</h3>
                      <p className="text-xs text-sage-500 flex items-center gap-1 mt-1 font-medium">
                        <MapPin className="w-3 h-3 text-red-500" /> {crop.location}
                      </p>
                    </div>
    
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase font-bold text-sage-400 tracking-wider">Price</p>
                        <p className="font-bold text-sage-900">{crop.price}</p>
                      </div>
                      <div className="space-y-1 text-right">
                        <p className="text-[10px] uppercase font-bold text-sage-400 tracking-wider">Quantity</p>
                        <p className="font-bold text-sage-900">{crop.quantity}</p>
                      </div>
                    </div>
    
                    <div className="flex items-center justify-between pt-4 border-t border-sage-50 mt-auto">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-[10px] font-bold text-primary-700">
                          {crop.seller[0]}
                        </div>
                        <span className="text-xs font-medium text-sage-600 truncate max-w-[80px]">{crop.seller}</span>
                      </div>
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        className="gap-2 shadow-sm rounded-xl"
                        onClick={() => setSelectedCrop(crop)}
                      >
                        <ShoppingCart className="w-4 h-4" /> Buy Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
      {filteredListings.length === 0 && (
        <div className="text-center py-20 bg-sage-50/50 rounded-[3rem] border-2 border-dashed border-sage-100">
          <Package className="w-12 h-12 text-sage-200 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-sage-900">No crops found</h3>
          <p className="text-sage-500">Try adjusting your search or filters.</p>
        </div>
      )}

      {selectedCrop && (
        <OrderPaymentModal 
          isOpen={!!selectedCrop}
          onClose={() => setSelectedCrop(null)}
          crop={selectedCrop}
        />
      )}
    </div>
  );
}
