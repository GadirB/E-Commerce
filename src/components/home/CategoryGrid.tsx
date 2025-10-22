"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone, Headphones, Watch, Laptop, Camera, Gamepad2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useSwipe } from "@/hooks/useSwipe";

// Mock category data
const categories = [
  {
    id: 1,
    name: "Smartphones",
    description: "Latest mobile technology",
    productCount: 156,
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&crop=center",
    color: "from-blue-500 to-purple-600",
    bgColor: "bg-blue-50",
    featured: true,
  },
  {
    id: 2,
    name: "Audio & Headphones",
    description: "Premium sound experience",
    productCount: 89,
    icon: Headphones,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&crop=center",
    color: "from-purple-500 to-pink-600",
    bgColor: "bg-purple-50",
    featured: false,
  },
  {
    id: 3,
    name: "Smart Watches",
    description: "Wearable technology",
    productCount: 67,
    icon: Watch,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&crop=center",
    color: "from-green-500 to-teal-600",
    bgColor: "bg-green-50",
    featured: true,
  },
  {
    id: 4,
    name: "Laptops & Computers",
    description: "High-performance computing",
    productCount: 124,
    icon: Laptop,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop&crop=center",
    color: "from-orange-500 to-red-600",
    bgColor: "bg-orange-50",
    featured: false,
  },
  {
    id: 5,
    name: "Cameras",
    description: "Capture every moment",
    productCount: 78,
    icon: Camera,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop&crop=center",
    color: "from-indigo-500 to-blue-600",
    bgColor: "bg-indigo-50",
    featured: false,
  },
  {
    id: 6,
    name: "Gaming",
    description: "Gaming gear & accessories",
    productCount: 203,
    icon: Gamepad2,
    image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop&crop=center",
    color: "from-red-500 to-pink-600",
    bgColor: "bg-red-50",
    featured: true,
  },
];

const CategoryCard = ({ category, index }: { category: any; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = category.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group relative ${category.featured ? 'md:col-span-2' : ''}`}
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
        <CardContent className="p-0 h-full">
          <div className={`relative h-full min-h-[280px] ${category.bgColor} overflow-hidden`}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 p-6 h-full flex flex-col justify-between">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <motion.div
                    animate={{ scale: isHovered ? 1.1 : 1 }}
                    transition={{ duration: 0.2 }}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}
                  >
                    <IconComponent className="w-6 h-6 text-white" />
                  </motion.div>
                  
                  {category.featured && (
                    <span className="inline-block px-2 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                      Featured
                    </span>
                  )}
                </div>

                <motion.div
                  animate={{ x: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-gray-400"
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </div>

              {/* Category Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {category.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {category.productCount} products
                  </span>
                  
                  <motion.div
                    animate={{ scale: isHovered ? 1.05 : 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-primary hover:text-primary-foreground hover:bg-primary"
                    >
                      Explore
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Hover Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5`}
            />

            {/* Decorative Elements */}
            <motion.div
              animate={{ 
                rotate: isHovered ? 180 : 0,
                scale: isHovered ? 1.2 : 1 
              }}
              transition={{ duration: 0.5 }}
              className="absolute top-4 right-4 w-8 h-8 border-2 border-white/20 rounded-full"
            />
            
            <motion.div
              animate={{ 
                y: isHovered ? -5 : 0,
                opacity: isHovered ? 0.8 : 0.4 
              }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-4 right-4 w-4 h-4 bg-white/20 rounded-full"
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function CategoryGrid() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const itemsPerSlide = 2;
  const totalSlides = Math.ceil(categories.length / itemsPerSlide);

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
      <section className="py-16 px-4 bg-gradient-to-b from-muted/20 to-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our wide range of premium products across different categories
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const getVisibleCategories = () => {
    if (!isMobile) return categories;
    const startIndex = currentSlide * itemsPerSlide;
    return categories.slice(startIndex, startIndex + itemsPerSlide);
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-muted/20 to-background">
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
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our wide range of premium products across different categories
          </p>
        </motion.div>

        {/* Categories Grid/Carousel */}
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

          {/* Categories Container */}
          <div 
            ref={swipeRef as React.RefObject<HTMLDivElement>}
            className={`${
              isMobile 
                ? "overflow-hidden" 
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            }`}
          >
            {isMobile ? (
              <motion.div
                className="flex gap-4"
                animate={{ x: -currentSlide * 100 + "%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {categories.map((category, index) => (
                  <div key={category.id} className="w-1/2 flex-shrink-0">
                    <CategoryCard category={category} index={index} />
                  </div>
                ))}
              </motion.div>
            ) : (
              categories.map((category, index) => (
                <CategoryCard key={category.id} category={category} index={index} />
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

        {/* View All Categories Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="px-8">
            View All Categories
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}