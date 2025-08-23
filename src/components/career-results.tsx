import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { CareerProfileOutput } from "@/ai/flows/career-analyzer";
import { Briefcase, GraduationCap, CheckCircle } from "lucide-react";

type CareerResultsProps = {
  results: CareerProfileOutput;
};

export function CareerResults({ results }: CareerResultsProps) {
  if (!results.careers || results.careers.length === 0) {
    return (
      <div className="mt-8 rounded-lg border bg-card p-8 text-center text-card-foreground">
        <h3 className="text-xl font-semibold">No Recommendations Found</h3>
        <p className="mt-2 text-muted-foreground">
          We couldn't generate career recommendations based on your input.
          Please try providing more details or different keywords.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-center">
          Your Recommended Career Paths
        </h2>
        <p className="mt-2 text-center text-muted-foreground">
          Based on your profile, here are some careers that could be a great fit
          for you.
        </p>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {results.careers.map((career, index) => (
          <AccordionItem
            value={`item-${index}`}
            key={index}
            className="mb-4 rounded-lg border bg-card text-card-foreground shadow-sm data-[state=open]:shadow-lg"
          >
            <AccordionTrigger className="p-6 text-left text-xl font-semibold hover:no-underline">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 rounded-full bg-primary/10 p-3">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <span>{career.title}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-6 pt-0">
              <p className="mb-6 text-muted-foreground">{career.description}</p>

              <div className="space-y-6">
                <div>
                  <h3 className="flex items-center gap-2 font-semibold text-lg mb-2">
                    <GraduationCap className="h-5 w-5 text-accent" />
                    Education Path
                  </h3>
                  <p className="text-muted-foreground pl-7">
                    {career.educationPath}
                  </p>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 font-semibold text-lg mb-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Why it's a good match
                  </h3>
                  <p className="text-muted-foreground pl-7">
                    {career.suitabilityExplanation}
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
