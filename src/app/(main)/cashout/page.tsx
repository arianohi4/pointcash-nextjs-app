import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rewards } from "@/lib/data";
import type { Reward } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const RewardCard = ({ reward }: { reward: Reward }) => (
  <Card className="flex flex-col">
    <CardHeader className="p-4 items-center">
       <div className="relative w-24 h-24">
         <Image src={reward.imageUrl} alt={reward.name} width={96} height={96} data-ai-hint={reward.dataAiHint} className="rounded-lg object-contain" />
        </div>
    </CardHeader>
    <CardContent className="flex-grow p-4 pt-0 text-center">
      <h3 className="font-semibold text-lg">{reward.name}</h3>
      <p className="text-primary font-bold text-md">{reward.points.toLocaleString()} PC</p>
    </CardContent>
    <CardFooter className="flex-col gap-2 p-4 pt-0">
        <Badge variant={reward.stock === 'In Stock' ? 'secondary' : 'destructive'} className="mb-2 w-full justify-center">{reward.stock}</Badge>
      <Button className="w-full" disabled={reward.stock === 'Out of Stock'}>
        Redeem
      </Button>
      <p className="text-xs text-muted-foreground">
        {reward.fee && `Fee: ${reward.fee}%. `}
        {reward.processingTime}
      </p>
    </CardFooter>
  </Card>
);

const renderRewards = (category: string) => {
  const filteredRewards = category === 'All' ? rewards : rewards.filter(r => r.category === category);
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {filteredRewards.map((reward) => (
        <RewardCard key={reward.id} reward={reward} />
      ))}
    </div>
  );
};

export default function CashoutPage() {
  const categories = ['All', 'Crypto', 'Gift Cards', 'Gaming', 'Cash'];

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">Cashout Rewards</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Exchange your points for real rewards.
        </p>
      </div>

      <Tabs defaultValue="All" className="w-full">
        <div className="flex justify-center mb-6">
            <TabsList className="grid w-full grid-cols-3 sm:grid-cols-5 max-w-lg mx-auto">
                {categories.map(cat => (
                    <TabsTrigger key={cat} value={cat}>{cat}</TabsTrigger>
                ))}
            </TabsList>
        </div>
        {categories.map(cat => (
             <TabsContent key={cat} value={cat}>
                {renderRewards(cat)}
             </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
