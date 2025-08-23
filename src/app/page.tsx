"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Lightbulb, GraduationCap, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { CareerProfileOutput } from "@/ai/flows/career-analyzer";
import { getCareerAnalysis } from "@/app/actions";
import { CareerResults } from "@/components/career-results";
import { CompassIcon } from "@/components/icons";

const formSchema = z.object({
  skills: z.string().min(10, {
    message: "Please describe your skills in at least 10 characters.",
  }),
  interests: z.string().min(10, {
    message: "Please describe your interests in at least 10 characters.",
  }),
  education: z.string().min(10, {
    message: "Please describe your education in at least 10 characters.",
  }),
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] =
    useState<CareerProfileOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skills: "",
      interests: "",
      education: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);

    const result = await getCareerAnalysis(values);

    if (result.success && result.data) {
      setAnalysisResult(result.data);
    } else {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: result.error || "An unexpected error occurred.",
      });
    }
    setIsLoading(false);
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl">
        <header className="flex flex-col items-center text-center mb-12">
          <CompassIcon className="w-16 h-16 text-primary mb-4" />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            CareerCompass
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover your future. Let our AI guide you to the perfect career or
            educational path.
          </p>
        </header>

        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl">Tell us about yourself</CardTitle>
            <CardDescription>
              The more detail you provide, the more accurate your
              recommendations will be.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <FormField
                  control={form.control}
                  name="skills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-lg">
                        <Wrench className="w-5 h-5 text-primary" /> Skills
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Python, Graphic Design, Public Speaking, Project Management..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        List your technical and soft skills.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="interests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-lg">
                        <Lightbulb className="w-5 h-5 text-primary" /> Interests
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., video games, sustainable technology, creative writing, hiking..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        What are you passionate about outside of work or school?
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="education"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-lg">
                        <GraduationCap className="w-5 h-5 text-primary" /> Education
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., B.S. in Computer Science, High School Diploma, Online certification in Digital Marketing..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Describe your highest level of education, major, and any
                        relevant coursework.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full sm:w-auto"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Find My Career Path"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {isLoading && (
          <div className="mt-12 text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">
              Analyzing your profile. This may take a moment...
            </p>
          </div>
        )}

        {analysisResult && (
          <section className="mt-12">
            <CareerResults results={analysisResult} />
          </section>
        )}
      </div>
    </main>
  );
}
