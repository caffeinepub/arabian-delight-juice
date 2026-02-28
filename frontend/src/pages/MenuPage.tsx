import React, { useState, useEffect } from 'react';
import { useSearch } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { MENU_DATA, MENU_CATEGORIES } from '../data/menuData';
import { CATEGORY_EMOJIS } from '../utils/menuImages';
import MenuItemCard from '../components/MenuItemCard';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function MenuPage() {
  const search = useSearch({ from: '/menu' }) as { category?: string };
  const [activeCategory, setActiveCategory] = useState<string>(
    search.category && MENU_CATEGORIES.includes(search.category as typeof MENU_CATEGORIES[number])
      ? search.category
      : 'Fresh Juices'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (search.category && MENU_CATEGORIES.includes(search.category as typeof MENU_CATEGORIES[number])) {
      setActiveCategory(search.category);
    }
  }, [search.category]);

  const filteredItems = MENU_DATA.filter(item => {
    const matchesCategory = item.category === activeCategory;
    const matchesSearch = searchQuery
      ? item.name.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  const allSearchResults = searchQuery
    ? MENU_DATA.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : null;

  const displayItems = allSearchResults ?? filteredItems;

  return (
    <main className="min-h-screen pt-20 pb-16">
      {/* Header */}
      <div className="relative py-12 px-4 text-center arabian-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background/90" />
        <div className="relative z-10">
          <div className="ornament justify-center mb-2">
            <span className="font-display text-xs tracking-widest text-gold uppercase">Our Menu</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-2">
            <span className="gold-text">Explore</span> Our Menu
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            136+ items across 14 categories — from fresh juices to Indo-Chinese mains
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* Search */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search menu items..."
            className="pl-10 bg-card border-gold/30 focus:border-gold"
          />
        </div>

        {/* Category Tabs */}
        {!searchQuery && (
          <div className="mb-8">
            <ScrollArea className="w-full">
              <div className="flex gap-2 pb-3 min-w-max">
                {MENU_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      activeCategory === cat
                        ? 'btn-gold shadow-gold'
                        : 'border border-gold/30 text-foreground/70 hover:border-gold hover:text-gold hover:bg-gold/5'
                    }`}
                  >
                    <span>{CATEGORY_EMOJIS[cat]}</span>
                    {cat}
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}

        {/* Category Title */}
        {!searchQuery && (
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">{CATEGORY_EMOJIS[activeCategory]}</span>
            <h2 className="font-serif text-2xl font-semibold text-foreground">{activeCategory}</h2>
            <span className="text-sm text-muted-foreground">({filteredItems.length} items)</span>
          </div>
        )}

        {searchQuery && (
          <div className="mb-6">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              Search results for &quot;{searchQuery}&quot;
              <span className="text-sm font-normal text-muted-foreground ml-2">({displayItems.length} found)</span>
            </h2>
          </div>
        )}

        {/* Items Grid */}
        {displayItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {displayItems.map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg">No items found</p>
          </div>
        )}
      </div>
    </main>
  );
}
