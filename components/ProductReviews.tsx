import React, { useState, useEffect } from 'react';
import { Star, User, Send, MessageSquare } from 'lucide-react';
import { Review } from '../types';

interface ProductReviewsProps {
  productId: string;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({ productId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', name: '' });
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    // Load reviews from localStorage
    const stored = localStorage.getItem('addis_reviews');
    if (stored) {
      const allReviews = JSON.parse(stored) as Review[];
      const productReviews = allReviews.filter(r => r.productId === productId);
      // Sort by newest first
      setReviews(productReviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    } else {
      setReviews([]);
    }
  }, [productId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.comment.trim() || !newReview.name.trim()) return;

    const review: Review = {
      id: Date.now().toString(),
      productId,
      userName: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString()
    };

    // Save to localStorage
    const stored = localStorage.getItem('addis_reviews');
    const allReviews = stored ? JSON.parse(stored) as Review[] : [];
    const updatedReviews = [...allReviews, review];
    
    localStorage.setItem('addis_reviews', JSON.stringify(updatedReviews));
    
    // Update state
    setReviews(prev => [review, ...prev]);
    setNewReview({ rating: 5, comment: '', name: '' });
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="mt-16 pt-16 border-t border-slate-100">
      <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
        <MessageSquare className="w-6 h-6 mr-3 text-orange-600" />
        Customer Reviews
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Reviews List */}
        <div className="space-y-6">
          {reviews.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl p-8 text-center border border-dashed border-slate-200">
              <Star className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">No reviews yet.</p>
              <p className="text-sm text-slate-400">Be the first to share your experience!</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center text-orange-700 font-bold">
                      {review.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{review.userName}</h4>
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3 h-3 ${star <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400">{formatDate(review.date)}</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{review.comment}</p>
              </div>
            ))
          )}
        </div>

        {/* Write Review Form */}
        <div className="bg-slate-50 rounded-2xl p-8 h-fit">
          <h3 className="font-bold text-lg text-slate-900 mb-6">Write a Review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= (hoverRating || newReview.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-slate-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Your Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Review</label>
              <textarea
                required
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="Share your thoughts on this product..."
                rows={4}
                className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-sm resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={!newReview.comment.trim() || !newReview.name.trim()}
              className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductReviews;