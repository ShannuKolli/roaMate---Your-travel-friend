import { useState, useEffect } from "react";
import { ArrowRightLeft, TrendingUp, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Currency = () => {
  const [amount, setAmount] = useState<string>("1000");
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("EUR");
  const [exchangeRate, setExchangeRate] = useState<number>(0.85);
  const [convertedAmount, setConvertedAmount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);

  const currencies = [
    { code: "USD", name: "US Dollar", flag: "🇺🇸" },
    { code: "EUR", name: "Euro", flag: "🇪🇺" },
    { code: "GBP", name: "British Pound", flag: "🇬🇧" },
    { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
    { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
    { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
    { code: "CHF", name: "Swiss Franc", flag: "🇨🇭" },
    { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
    { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
    { code: "SGD", name: "Singapore Dollar", flag: "🇸🇬" },
  ];

  // Simulate currency conversion (in real app, you'd use a real API)
  useEffect(() => {
    const convertCurrency = () => {
      setIsLoading(true);
      
      // Simulate API delay
      setTimeout(() => {
        // Mock exchange rates (in real app, use actual API)
        const mockRates: { [key: string]: { [key: string]: number } } = {
          USD: { EUR: 0.85, GBP: 0.73, JPY: 110, CAD: 1.25, AUD: 1.35, CHF: 0.92, CNY: 6.45, INR: 74.5, SGD: 1.35 },
          EUR: { USD: 1.18, GBP: 0.86, JPY: 130, CAD: 1.47, AUD: 1.59, CHF: 1.08, CNY: 7.6, INR: 87.8, SGD: 1.59 },
          // Add more rates as needed...
        };

        const rate = mockRates[fromCurrency]?.[toCurrency] || 1;
        setExchangeRate(rate);
        setConvertedAmount(parseFloat(amount) * rate);
        setIsLoading(false);
      }, 500);
    };

    if (amount && fromCurrency && toCurrency) {
      convertCurrency();
    }
  }, [amount, fromCurrency, toCurrency]);

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const popularPairs = [
    { from: "USD", to: "EUR", rate: 0.85 },
    { from: "USD", to: "GBP", rate: 0.73 },
    { from: "EUR", to: "GBP", rate: 0.86 },
    { from: "USD", to: "JPY", rate: 110 },
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Currency Converter
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get real-time exchange rates and convert currencies for accurate travel budgeting.
          </p>
        </div>

        {/* Main Converter */}
        <Card className="p-8 mb-8 shadow-travel">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
            {/* From Currency */}
            <div className="space-y-4">
              <Label htmlFor="from-amount" className="text-base font-semibold">From</Label>
              <div className="space-y-2">
                <Input
                  id="from-amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-lg font-semibold"
                  placeholder="Enter amount"
                />
                <Select value={fromCurrency} onValueChange={setFromCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.code} value={currency.code}>
                        <div className="flex items-center space-x-2">
                          <span>{currency.flag}</span>
                          <span>{currency.code}</span>
                          <span className="text-muted-foreground text-sm">- {currency.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <Button 
                variant="outline" 
                size="icon"
                onClick={swapCurrencies}
                className="rounded-full w-12 h-12 hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <ArrowRightLeft className="h-5 w-5" />
              </Button>
            </div>

            {/* To Currency */}
            <div className="space-y-4">
              <Label htmlFor="to-amount" className="text-base font-semibold">To</Label>
              <div className="space-y-2">
                <div className="relative">
                  <Input
                    id="to-amount"
                    type="text"
                    value={isLoading ? "Converting..." : convertedAmount.toFixed(2)}
                    readOnly
                    className="text-lg font-semibold bg-muted"
                  />
                  {isLoading && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent" />
                    </div>
                  )}
                </div>
                <Select value={toCurrency} onValueChange={setToCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.code} value={currency.code}>
                        <div className="flex items-center space-x-2">
                          <span>{currency.flag}</span>
                          <span>{currency.code}</span>
                          <span className="text-muted-foreground text-sm">- {currency.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Exchange Rate Info */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span>
                1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
              </span>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-1">
              Rates are for reference only. Actual rates may vary.
            </p>
          </div>
        </Card>

        {/* Popular Currency Pairs */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Popular Currency Pairs</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {popularPairs.map((pair, index) => (
              <Card 
                key={index}
                className="p-4 cursor-pointer hover:shadow-card transition-smooth"
                onClick={() => {
                  setFromCurrency(pair.from);
                  setToCurrency(pair.to);
                }}
              >
                <div className="text-center">
                  <div className="text-sm font-medium text-muted-foreground mb-1">
                    {pair.from}/{pair.to}
                  </div>
                  <div className="text-lg font-bold text-foreground">
                    {pair.rate.toFixed(4)}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Travel Tips */}
        <Card className="p-6 bg-accent/10 border-accent/20">
          <div className="flex items-start space-x-3">
            <DollarSign className="h-6 w-6 text-accent mt-1" />
            <div>
              <h4 className="font-semibold text-foreground mb-2">Travel Money Tips</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Always check current rates before exchanging money</li>
                <li>• Consider using cards with no foreign transaction fees</li>
                <li>• Keep some local currency for small purchases</li>
                <li>• Notify your bank about travel plans to avoid card blocks</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Currency;