import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, CircleDollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Program } from "@/lib/programs";

export function ProgramCard({ program }: { program: Program }) {
  const [failedImage, setFailedImage] = useState<string>();
  const showImage = program.image && program.image !== failedImage;

  return (
    <Card
      className={cn(
        "overflow-hidden h-full flex flex-col border-transparent shadow-md hover:shadow-xl transition-shadow",
        !program.approved && "border-2 border-dashed border-amber-500",
      )}
    >
      {/* The solid background stands in when there is no usable image */}
      <div className="h-40 overflow-hidden relative bg-primary">
        {showImage && (
          <img
            src={program.image}
            alt=""
            onError={() => setFailedImage(program.image)}
            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-transparent flex flex-col justify-end p-5">
          <h3 className="text-white text-xl font-serif font-bold">
            {program.title}
          </h3>
        </div>
        {!program.approved && (
          <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-primary">
            Draft · row {program.row}
          </span>
        )}
      </div>
      <CardContent className="p-5 flex-grow">
        <div className="border-l-4 border-amber-400 pl-3 mb-4">
          <div className="flex items-center gap-2 text-primary font-semibold mb-1">
            <Calendar className="h-4 w-4 shrink-0" />
            <span className="text-sm">WHEN:</span>
            <span className="text-sm ml-auto">{program.schedule}</span>
          </div>
          <div className="flex items-center gap-2 text-primary font-semibold mb-1">
            <Clock className="h-4 w-4 shrink-0" />
            <span className="text-sm">TIME:</span>
            <span className="text-sm ml-auto">{program.time}</span>
          </div>
          <div className="flex items-center gap-2 text-primary font-semibold">
            <CircleDollarSign className="h-4 w-4 shrink-0" />
            <span className="text-sm">COST:</span>
            <span className="text-sm ml-auto">{program.cost}</span>
          </div>
        </div>
        <div className="mb-3">
          <h4 className="text-sm uppercase font-semibold text-gray-500 mb-1">
            DETAILS
          </h4>
          <p className="text-gray-700 text-sm whitespace-pre-line break-words">
            {program.description}
          </p>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between gap-2 flex-wrap">
        {program.link && (
          <a
            href={program.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-amber-300 transition-colors"
            aria-label={`Register for ${program.title}`}
          >
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full w-full sm:w-auto">
              Register for Program
            </Button>
          </a>
        )}
      </CardFooter>
    </Card>
  );
}

export function ProgramCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-md animate-pulse">
      <div className="h-40 bg-primary/20" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-3/4 rounded bg-gray-200" />
        <div className="h-4 w-2/3 rounded bg-gray-200" />
        <div className="h-4 w-1/2 rounded bg-gray-200" />
        <div className="h-16 rounded bg-gray-100" />
      </div>
    </div>
  );
}
