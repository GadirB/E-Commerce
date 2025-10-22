"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Star, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useSwipe } from "@/hooks/useSwipe";

// Mock product data
const trendingProducts = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&crop=center",
    badge: "Best Seller",
    colors: ["#000000", "#FFFFFF", "#FF6B6B"],
  },
  {
    id: 2,
    name: "Smart Watch Series X",
    price: 449,
    originalPrice: 549,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center",
    badge: "New",
    colors: ["#1F2937", "#EF4444", "#3B82F6"],
  },
  {
    id: 3,
    name: "Minimalist Backpack",
    price: 89,
    originalPrice: 129,
    rating: 4.7,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center",
    badge: "Sale",
    colors: ["#374151", "#059669", "#DC2626"],
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    price: 599,
    originalPrice: 799,
    rating: 4.6,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&crop=center",
    badge: "Premium",
    colors: ["#111827", "#6B7280", "#F3F4F6"],
  },
  {
    id: 5,
    name: "Wireless Charging Pad",
    price: 49,
    originalPrice: 69,
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1609592806596-b43bada2d7b5?w=300&h=300&fit=crop&crop=center",
    badge: "Eco-Friendly",
    colors: ["#000000", "#FFFFFF"],
  },
  {
    id: 6,
    name: "Premium Coffee Maker",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 91,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop&crop=center",
    badge: "Editor's Choice",
    colors: ["#1F2937", "#EF4444", "#F59E0B"],
  },
];

const ProductCard = ({ product, index }: { product: any; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const discountPercentage = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
        <CardContent className="p-0">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Badge */}
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                {product.badge}
              </span>
            </div>

            {/* Discount Badge */}
            {discountPercentage > 0 && (
              <div className="absolute top-3 right-3 z-10">
                <span className="px-2 py-1 text-xs font-semibold bg-red-500 text-white rounded-full">
                  -{discountPercentage}%
                </span>
              </div>
            )}

            {/* Product Image */}
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            </div>

            {/* Hover Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-black/20 flex items-center justify-center gap-2"
            >
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full w-10 h-10 p-0 bg-white/90 hover:bg-white"
                onClick={() => setIsWishlisted(!isWishlisted)}
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
                  }`}
                />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full w-10 h-10 p-0 bg-white/90 hover:bg-white"
              >
                <Eye className="w-4 h-4 text-gray-600" />
              </Button>
              <Button
                size="sm"
                className="rounded-full w-10 h-10 p-0"
              >
                <ShoppingCart className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="p-4 space-y-3">
            {/* Rating */}
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.reviews})
              </span>
            </div>

            {/* Product Name */}
            <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Colors */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Colors:</span>
              <div className="flex gap-1">
                {product.colors.map((color: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-4 h-4 rounded-full border-2 transition-all ${
                      selectedColor === index
                        ? "border-gray-900 scale-110"
                        : "border-gray-300"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-900">
                ${product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-gray-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button className="w-full group-hover:bg-primary/90 transition-colors">
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function TrendingProducts() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const itemsPerSlide = 2;
  const totalSlides = Math.ceil(trendingProducts.length / itemsPerSlide);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const swipeRef = useSwipe({
    onSwipeLeft: nextSlide,
    onSwipeRight: prevSlide,
    threshold: 50,
  });

  // Prevent hydration mismatch by not rendering mobile-specific content until mounted
  if (!mounted) {
    return (
      <section className="py-16 px-4 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trending Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the most popular items that everyone is talking about
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {trendingProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trending Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the most popular items that everyone is talking about
          </p>
        </motion.div>

        {/* Products Grid/Carousel */}
        <div className="relative">
          {/* Mobile Navigation Arrows */}
          {isMobile && totalSlides > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm"
                onClick={prevSlide}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm"
                onClick={nextSlide}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          {/* Products Container */}
          <div 
            ref={swipeRef as React.RefObject<HTMLDivElement>}
            className={`${
              isMobile 
                ? "overflow-hidden" 
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            }`}
          >
            {isMobile ? (
              <motion.div
                className="flex gap-4"
                animate={{ x: -currentSlide * 100 + "%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {trendingProducts.map((product, index) => (
                  <div key={product.id} className="w-1/2 flex-shrink-0">
                    <ProductCard product={product} index={index} />
                  </div>
                ))}
              </motion.div>
            ) : (
              trendingProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))
            )}
          </div>

          {/* Mobile Dots Indicator */}
          {isMobile && totalSlides > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentSlide ? "bg-primary" : "bg-gray-300"
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          )}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="px-8">
            View All Products
          </Button>
        </motion.div>
      </div>
    </section>
  );
}