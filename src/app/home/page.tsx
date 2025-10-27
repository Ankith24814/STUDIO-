"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Lightbulb, GraduationCap, Wrench, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { CareerProfileOutput } from "@/ai/flows/career-analyzer";
import { getCareerAnalysis } from "@/app/actions";
import { CareerResults } from "@/components/career-results";
import { Sidebar } from "@/components/sidebar";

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
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 h-screen overflow-y-auto p-4 sm:p-6 md:p-8 relative">
        <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary -z-10" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl mx-auto"
        >
          {!analysisResult && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-xl shadow-2xl shadow-primary/10"
              >
                <div className="p-6 sm:p-10">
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
                            <FormLabel className="flex items-center gap-2 text-lg font-semibold">
                              <Wrench className="w-5 h-5 text-primary" /> Your Skills
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="e.g., Python, Graphic Design, Public Speaking, Project Management..."
                                className="min-h-[100px] bg-background/70"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="interests"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2 text-lg font-semibold">
                              <Lightbulb className="w-5 h-5 text-primary" /> Your Interests
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="e.g., video games, sustainable technology, creative writing, hiking..."
                                className="min-h-[100px] bg-background/70"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="education"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2 text-lg font-semibold">
                              <GraduationCap className="w-5 h-5 text-primary" /> Your Education
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="e.g., B.S. in Computer Science, High School Diploma, Online certification in Digital Marketing..."
                                className="min-h-[100px] bg-background/70"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          disabled={isLoading}
                          size="lg"
                          className="w-full sm:w-auto"
                        >
                          {isLoading ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Analyzing...
                            </>
                          ) : (
                            <>
                              <Sparkles className="mr-2 h-4 w-4" />
                              Find My Path
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
                className="mt-12 text-center"
              >
                <Loader2 className="mx-auto h-16 w-16 animate-spin text-primary" />
                <p className="mt-6 text-lg font-medium text-muted-foreground">
                  Charting your course...
                </p>
                <p className="text-muted-foreground">This may take a moment.</p>
              </motion.div>
            )}

            {analysisResult && (
              <motion.section
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-12"
              >
                <CareerResults
                  results={analysisResult}
                  onReset={() => {
                    setAnalysisResult(null);
                    form.reset();
                  }}
                />
              </motion.section>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
    </div>
  );
}
