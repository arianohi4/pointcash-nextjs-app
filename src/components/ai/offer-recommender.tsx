'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, LoaderCircle, ServerCrash, Gift, ArrowRight } from 'lucide-react';
import { getOfferRecommendations, OfferRecommendationInput } from '@/ai/flows/offer-recommendation';

export function OfferRecommender() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [formData, setFormData] = useState<OfferRecommendationInput>({
    userActivity: 'Completed 3 surveys about lifestyle and technology. Cashed out $10 in Bitcoin. Visited app download offers for puzzle games.',
    userProfile: '25-year-old male from the United States. Interested in gaming, technology, and finance. Uses an Android device primarily.',
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const result = await getOfferRecommendations(formData);
      if (result && result.recommendations) {
        setRecommendations(result.recommendations);
      } else {
        setError('No recommendations found. Try adjusting your profile.');
      }
    } catch (err) {
      setError('Failed to get recommendations. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <CardTitle>AI Offer Recommendations</CardTitle>
          </div>
          <CardDescription>
            Let our AI find the best offers for you. Describe your activity and profile below.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userActivity">Your Recent Activity</Label>
            <Textarea
              id="userActivity"
              placeholder="e.g., Completed surveys, played games, watched videos..."
              value={formData.userActivity}
              onChange={(e) => setFormData({ ...formData, userActivity: e.target.value })}
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="userProfile">Your Profile & Interests</Label>
            <Textarea
              id="userProfile"
              placeholder="e.g., Age, country, interests like gaming, shopping..."
              value={formData.userProfile}
              onChange={(e) => setFormData({ ...formData, userProfile: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Get Recommendations
              </>
            )}
          </Button>
          
          {error && (
            <Alert variant="destructive">
              <ServerCrash className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {recommendations.length > 0 && (
            <div className="w-full space-y-2">
                <h3 className="font-semibold">Here are your top picks:</h3>
                <ul className="list-none space-y-2">
                    {recommendations.map((rec, index) => (
                        <li key={index} className="flex items-center gap-3 rounded-md border p-3">
                            <Gift className="h-5 w-5 text-accent" />
                            <span className="flex-1">{rec}</span>
                             <Button variant="ghost" size="sm">
                                Start Offer <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </li>
                    ))}
                </ul>
            </div>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
