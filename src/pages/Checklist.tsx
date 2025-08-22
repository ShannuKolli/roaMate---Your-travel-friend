import { useState } from "react";
import { CheckCircle2, Circle, Package, Shirt, Droplet, Pill, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const Checklist = () => {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const checklistCategories = [
    {
      id: "clothing",
      title: "Clothing & Accessories",
      icon: Shirt,
      items: [
        "Underwear and socks",
        "T-shirts and casual wear",
        "Pants/trousers",
        "Jacket/sweater",
        "Comfortable walking shoes",
        "Formal outfit",
        "Sleepwear",
        "Hat/cap",
        "Sunglasses",
        "Belt",
        "Swimwear"
      ]
    },
    {
      id: "toiletries",
      title: "Toiletries & Personal Care",
      icon: Droplet,
      items: [
        "Toothbrush and toothpaste",
        "Shampoo and conditioner",
        "Body wash/soap",
        "Deodorant",
        "Razor and shaving cream",
        "Moisturizer",
        "Sunscreen",
        "Hair brush/comb",
        "Nail clippers",
        "Perfume/cologne",
        "Face wash"
      ]
    },
    {
      id: "essentials",
      title: "Travel Essentials",
      icon: Package,
      items: [
        "Passport/ID",
        "Travel tickets",
        "Hotel reservations",
        "Travel insurance docs",
        "Credit cards",
        "Cash",
        "Driver's license",
        "Emergency contacts",
        "Itinerary",
        "Maps/guidebooks",
        "Travel pillow"
      ]
    },
    {
      id: "medicines",
      title: "Medicines & Health",
      icon: Pill,
      items: [
        "Prescription medications",
        "Pain relievers",
        "Antacid tablets",
        "Band-aids",
        "Thermometer",
        "Hand sanitizer",
        "Vitamins",
        "Motion sickness pills",
        "Allergy medication",
        "First aid kit",
        "Health insurance card"
      ]
    },
    {
      id: "gadgets",
      title: "Gadgets & Electronics",
      icon: Zap,
      items: [
        "Smartphone",
        "Phone charger",
        "Power bank",
        "Camera",
        "Headphones",
        "Laptop/tablet",
        "Universal adapter",
        "Extension cord",
        "Memory cards",
        "Bluetooth speaker",
        "E-reader"
      ]
    }
  ];

  const toggleItem = (itemId: string) => {
    const newCheckedItems = new Set(checkedItems);
    if (newCheckedItems.has(itemId)) {
      newCheckedItems.delete(itemId);
    } else {
      newCheckedItems.add(itemId);
    }
    setCheckedItems(newCheckedItems);
  };

  const getCompletionStats = () => {
    const totalItems = checklistCategories.reduce((sum, category) => sum + category.items.length, 0);
    const completedItems = checkedItems.size;
    return { completed: completedItems, total: totalItems, percentage: Math.round((completedItems / totalItems) * 100) };
  };

  const clearAll = () => setCheckedItems(new Set());
  const checkAll = () => {
    const allItems = new Set<string>();
    checklistCategories.forEach((category, categoryIndex) => {
      category.items.forEach((_, itemIndex) => {
        allItems.add(`${categoryIndex}-${itemIndex}`);
      });
    });
    setCheckedItems(allItems);
  };

  const stats = getCompletionStats();

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Travel Checklist
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Never forget essentials again! Check off items as you pack for a stress-free departure.
          </p>

          {/* Progress Stats */}
          <Card className="max-w-md mx-auto p-6 bg-hero-gradient text-background shadow-travel">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold">Progress</span>
              <span className="text-2xl font-bold">{stats.percentage}%</span>
            </div>
            <div className="bg-background/20 rounded-full h-3 mb-4">
              <div 
                className="bg-background rounded-full h-3 transition-smooth"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
            <p className="text-sm opacity-90">
              {stats.completed} of {stats.total} items packed
            </p>
          </Card>

          <div className="flex gap-4 justify-center mt-6">
            <Button onClick={checkAll} variant="travel">
              Check All
            </Button>
            <Button onClick={clearAll} variant="outline">
              Clear All
            </Button>
          </div>
        </div>

        {/* Checklist Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {checklistCategories.map((category, categoryIndex) => (
            <Card key={category.id} className="p-6 shadow-card">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-primary/10 rounded-lg mr-4">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-3">
                {category.items.map((item, itemIndex) => {
                  const itemId = `${categoryIndex}-${itemIndex}`;
                  const isChecked = checkedItems.has(itemId);

                  return (
                    <div 
                      key={itemIndex}
                      className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted/50 transition-smooth cursor-pointer"
                      onClick={() => toggleItem(itemId)}
                    >
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={() => toggleItem(itemId)}
                        className="data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                      />
                      <span className={`flex-1 ${isChecked ? 'line-through text-muted-foreground' : 'text-foreground'} transition-smooth`}>
                        {item}
                      </span>
                      {isChecked && (
                        <CheckCircle2 className="h-4 w-4 text-accent" />
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Checklist;