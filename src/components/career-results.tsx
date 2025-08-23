import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import type { CareerProfileOutput } from "@/ai/flows/career-analyzer";
import { Briefcase, GraduationCap, CheckCircle, ArrowLeft, Sparkles, BookOpen, Target } from "lucide-react";
import { motion } from "framer-motion";

type CareerResultsProps = {
  results: CareerProfileOutput;
  onReset: () => void;
};

export function CareerResults({ results, onReset }: CareerResultsProps) {
  if (!results.careers || results.careers.length === 0) {
    return (
      <div className="mt-8 rounded-xl glass-card p-8 text-center text-card-foreground shadow-2xl">
        <h3 className="text-2xl font-bold">No Recommendations Found</h3>
        <p className="mt-4 text-lg text-muted-foreground">
          We couldn't generate career recommendations based on your input. Please try providing more details.
        </p>
        <Button onClick={onReset} className="mt-6" size="lg">
          <ArrowLeft className="mr-2" />
          Go Back
        </Button>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="w-full space-y-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="inline-block bg-primary/10 p-3 rounded-full mb-4">
          <Sparkles className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">
          Your Future Awaits
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-muted-foreground">
          Here are some career paths tailored to your unique profile.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        <Accordion type="single" collapsible className="w-full">
          {results.careers.map((career, index) => (
            <motion.div variants={itemVariants} key={index}>
              <AccordionItem
                value={`item-${index}`}
                className="mb-4 rounded-xl border-0 glass-card overflow-hidden shadow-lg shadow-primary/5"
              >
                <AccordionTrigger className="p-6 text-left text-xl font-bold hover:no-underline hover:bg-primary/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 rounded-full bg-primary/10 p-3">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-2xl">{career.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-6 pt-0">
                  <p className="mb-8 text-lg text-muted-foreground">{career.description}</p>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <h3 className="flex items-center gap-3 font-bold text-xl text-accent">
                        <GraduationCap className="h-6 w-6" />
                        Education Path
                      </h3>
                      <p className="text-muted-foreground text-base border-l-4 border-accent pl-4">
                        {career.educationPath}
                      </p>
                    </div>
                    <div className="space-y-6">
                      <h3 className="flex items-center gap-3 font-bold text-xl text-primary">
                        <Target className="h-6 w-6" />
                        Why it's a good match
                      </h3>
                      <p className="text-muted-foreground text-base border-l-4 border-primary pl-4">
                        {career.suitabilityExplanation}
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: results.careers.length * 0.1 + 0.5 }}
        className="text-center pt-8"
      >
        <Button onClick={onReset} size="lg" variant="outline">
          <ArrowLeft className="mr-2" />
          Start a New Analysis
        </Button>
      </motion.div>
    </div>
  );
}
