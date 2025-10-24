'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getRecommendationsAction } from '@/app/actions';
import { Wand2, Loader2 } from 'lucide-react';

const FormSchema = z.object({
  prompt: z.string().min(10, { message: 'Please describe your needs in a bit more detail.' }),
});

export function RecommendationTool() {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: { prompt: '' },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    const result = await getRecommendationsAction(data.prompt);

    if (result.error) {
      setError(result.error);
    } else {
      setRecommendations(result.recommendations || []);
    }
    setIsLoading(false);
  }

  return (
    <Card className="bg-card/50 border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Wand2 className="h-8 w-8 text-primary" />
          <div>
            <CardTitle className="font-headline text-2xl">Need a Recommendation?</CardTitle>
            <CardDescription>Use our AI-powered tool to find the perfect service for you.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Describe what you're looking for:</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I have an important event and need to look my absolute best. My beard is a bit unruly.'"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Finding Services...
                </>
              ) : (
                'Get Recommendations'
              )}
            </Button>
          </form>
        </Form>
        {(recommendations.length > 0 || error) && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2 text-foreground/90">Our Suggestions:</h3>
            {error && <p className="text-destructive text-sm">{error}</p>}
            {recommendations.length > 0 && (
              <ul className="list-disc list-inside space-y-1 rounded-md border border-border bg-background p-4">
                {recommendations.map((rec, index) => (
                  <li key={index} className="text-muted-foreground">
                    {rec}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
