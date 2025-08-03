import { OfferRecommender } from "@/components/ai/offer-recommender";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { featuredOffers, offerWalls } from "@/lib/data";
import { ArrowRight, Flame, Search } from "lucide-react";
import Image from "next/image";
import { Input } from "@/components/ui/input";

export default function EarnPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      
      <section>
        <OfferRecommender />
      </section>

      <Separator />

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Flame className="text-primary" />
            Featured Offers
          </h2>
          <Button variant="ghost">
            View All <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredOffers.map((offer) => (
            <Card key={offer.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
              <CardHeader className="p-0">
                <Image
                  src={offer.imageUrl}
                  alt={offer.title}
                  width={400}
                  height={200}
                  data-ai-hint={offer.dataAiHint}
                  className="w-full h-40 object-cover"
                />
                 <CardTitle className="text-base font-semibold p-4 pb-0 line-clamp-2">{offer.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-2 flex-grow">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{offer.category} - {offer.device}</span>
                </div>
              </CardContent>
              <CardFooter className="bg-secondary/50 p-4 flex justify-between items-center mt-auto">
                <span className="text-lg font-bold text-primary">{offer.payout.toLocaleString()} PC</span>
                <Button size="sm">Start Offer</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
      
      <Separator />

      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Offer Walls & Surveys</h2>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
           {offerWalls.map((wall) => (
             <Card key={wall.id} className="flex flex-col items-center justify-center p-6 text-center hover:bg-card/80 transition-colors">
                <Image src={wall.logoUrl} alt={`${wall.name} logo`} width={64} height={64} data-ai-hint={wall.dataAiHint} className="rounded-lg mb-4"/>
                <h3 className="text-lg font-semibold">{wall.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{wall.description}</p>
                <Button variant="outline" className="w-full">
                    Visit <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
             </Card>
           ))}
        </div>
      </section>

    </div>
  );
}
