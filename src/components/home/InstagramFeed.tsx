"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Heart, MessageCircle, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

// Consistent number formatting function to prevent hydration issues
const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
};

// Mock Instagram posts data
const instagramPosts = [
  {
    id: 1,
    image: "/api/placeholder/300/300",
    likes: 1234,
    comments: 89,
    caption: "New arrivals are here! Check out our latest collection 🛍️ #fashion #newcollection",
    timestamp: "2h",
  },
  {
    id: 2,
    image: "/api/placeholder/300/300",
    likes: 2156,
    comments: 156,
    caption: "Behind the scenes at our photoshoot 📸 #behindthescenes #photography",
    timestamp: "5h",
  },
  {
    id: 3,
    image: "/api/placeholder/300/300",
    likes: 987,
    comments: 67,
    caption: "Customer spotlight! Thanks for sharing @username ❤️ #customerlove",
    timestamp: "1d",
  },
  {
    id: 4,
    image: "/api/placeholder/300/300",
    likes: 3421,
    comments: 234,
    caption: "Flash sale alert! 50% off selected items 🔥 #sale #flashsale",
    timestamp: "2d",
  },
  {
    id: 5,
    image: "/api/placeholder/300/300",
    likes: 1876,
    comments: 123,
    caption: "Sustainable fashion for a better tomorrow 🌱 #sustainable #ecofriendly",
    timestamp: "3d",
  },
  {
    id: 6,
    image: "/api/placeholder/300/300",
    likes: 2543,
    comments: 189,
    caption: "Style inspiration for the weekend ✨ #weekend #style #inspiration",
    timestamp: "4d",
  },
];

const InstagramPost = ({ post, index }: { post: any; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <div className="relative aspect-square">
          <Image
            src={post.image}
            alt={`Instagram post ${post.id}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/60 flex items-center justify-center"
          >
            <div className="text-white text-center space-y-4">
              <div className="flex items-center justify-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Heart className="w-6 h-6 fill-white" />
                  <span className="font-semibold">
                    {mounted ? formatNumber(post.likes) : post.likes}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-6 h-6" />
                  <span className="font-semibold">{post.comments}</span>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View Post
              </Button>
            </div>
          </motion.div>

          {/* Instagram icon */}
          <div className="absolute top-3 right-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
              <Instagram className="w-4 h-4 text-pink-600" />
            </div>
          </div>

          {/* Timestamp */}
          <div className="absolute bottom-3 left-3">
            <div className="bg-black/60 backdrop-blur-sm rounded-full px-3 py-1">
              <span className="text-white text-xs font-medium">{post.timestamp}</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default function InstagramFeed() {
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
          <div className="flex items-center justify-center mb-4">
            <Instagram className="w-8 h-8 text-pink-600 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Follow Us on Instagram
            </h2>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Stay updated with our latest products, behind-the-scenes content, and customer stories
          </p>
          <Button 
            variant="outline" 
            className="border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white"
          >
            <Instagram className="w-4 h-4 mr-2" />
            @yourstore
          </Button>
        </motion.div>

        {/* Instagram Posts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post, index) => (
            <InstagramPost key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Share Your Style & Get Featured!
            </h3>
            <p className="text-pink-100 mb-6 max-w-2xl mx-auto">
              Tag us in your posts wearing our products for a chance to be featured on our page and win exclusive discounts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="secondary" 
                size="lg"
                className="bg-white text-pink-600 hover:bg-pink-50"
              >
                <Instagram className="w-5 h-5 mr-2" />
                Follow @yourstore
              </Button>
              <div className="text-pink-100 text-sm">
                Use hashtag <span className="font-semibold text-white">#YourStorStyle</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}