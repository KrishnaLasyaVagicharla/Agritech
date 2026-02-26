import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { categories, cropTypes, states } from '../data/equipmentData';

interface SearchFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedCropType: string;
  onCropTypeChange: (value: string) => void;
  selectedState: string;
  onStateChange: (value: string) => void;
  priceRange: number[];
  onPriceRangeChange: (value: number[]) => void;
  availableOnly: boolean;
  onAvailableOnlyChange: (value: boolean) => void;
  totalResults: number;
  t: any;
}

export function SearchFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedCropType,
  onCropTypeChange,
  selectedState,
  onStateChange,
  priceRange,
  onPriceRangeChange,
  availableOnly,
  onAvailableOnlyChange,
  totalResults,
  t,
}: SearchFiltersProps) {
  const activeFiltersCount = [
    selectedCategory !== 'All Equipment',
    selectedCropType !== 'All Crops',
    selectedState !== 'all',
    priceRange[1] < 10000,
    availableOnly,
  ].filter(Boolean).length;

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <SlidersHorizontal className="h-5 w-5 text-green-600" />
            <span>{t.title}</span>
          </CardTitle>
          {activeFiltersCount > 0 && (
            <Badge className="bg-green-600">
              {activeFiltersCount} active
            </Badge>
          )}
        </div>
        <p className="text-sm text-gray-500">{totalResults} {t.results}</p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search">{t.search}</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              id="search"
              placeholder={t.search + "..."}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label htmlFor="category">{t.category}</Label>
          <Select value={selectedCategory} onValueChange={onCategoryChange}>
            <SelectTrigger id="category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Crop Type */}
        <div className="space-y-2">
          <Label htmlFor="cropType">{t.cropType}</Label>
          <Select value={selectedCropType} onValueChange={onCropTypeChange}>
            <SelectTrigger id="cropType">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {cropTypes.map((crop) => (
                <SelectItem key={crop} value={crop}>
                  {crop}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* State */}
        <div className="space-y-2">
          <Label htmlFor="state">{t.state}</Label>
          <Select value={selectedState} onValueChange={onStateChange}>
            <SelectTrigger id="state">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All States</SelectItem>
              {states.map((state) => (
                <SelectItem key={state} value={state}>
                  {state}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <Label>{t.priceRange}</Label>
          <div className="pt-2">
            <Slider
              value={priceRange}
              onValueChange={onPriceRangeChange}
              min={0}
              max={10000}
              step={100}
              className="w-full"
            />
          </div>
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </div>

        {/* Availability */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="available"
            checked={availableOnly}
            onChange={(e) => onAvailableOnlyChange(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
          />
          <Label htmlFor="available" className="cursor-pointer">
            {t.availableOnly}
          </Label>
        </div>
      </CardContent>
    </Card>
  );
}
