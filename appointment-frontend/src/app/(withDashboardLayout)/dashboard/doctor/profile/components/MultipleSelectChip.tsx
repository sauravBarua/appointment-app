import * as React from "react";
import { X, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface Specialty {
  id: string;
  title: string;
}

interface SpecialtiesApiResponse {
  data?: Specialty[];
  meta?: unknown;
}

interface MultipleSelectChipProps {
  allSpecialties: SpecialtiesApiResponse | Specialty[];
  setSelectedIds: (ids: string[]) => void;
  selectedIds: string[];
}

export default function MultipleSelectChip({
  allSpecialties,
  setSelectedIds,
  selectedIds,
}: MultipleSelectChipProps) {
  const [open, setOpen] = React.useState(false);

  // Handle both API response format and direct array format
  const specialtiesArray: Specialty[] = React.useMemo(() => {
    if (Array.isArray(allSpecialties)) {
      return allSpecialties;
    }
    return allSpecialties?.data || [];
  }, [allSpecialties]);

  const handleSelect = (specialtyId: string) => {
    const newSelectedIds = selectedIds.includes(specialtyId)
      ? selectedIds.filter((id) => id !== specialtyId)
      : [...selectedIds, specialtyId];
    setSelectedIds(newSelectedIds);
  };

  const handleRemove = (specialtyId: string) => {
    setSelectedIds(selectedIds.filter((id) => id !== specialtyId));
  };

  const selectedSpecialties = specialtiesArray.filter((specialty) =>
    selectedIds.includes(specialty.id)
  );

  return (
    <div className="w-full">
      <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block">
        Specialties
      </label>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between min-h-[40px] h-auto py-2"
          >
            <div className="flex flex-wrap gap-1 flex-1">
              {selectedSpecialties.length === 0 ? (
                <span className="text-muted-foreground">
                  Select specialties...
                </span>
              ) : (
                selectedSpecialties.map((specialty) => (
                  <Badge
                    key={specialty.id}
                    variant="secondary"
                    className="mr-1 mb-1"
                  >
                    {specialty.title}
                    <span
                      className="ml-1 ring-offset-background rounded-full outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          handleRemove(specialty.id);
                        }
                      }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleRemove(specialty.id);
                      }}
                    >
                      <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                    </span>
                  </Badge>
                ))
              )}
            </div>
            <ChevronDown className="h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>{" "}
        <PopoverContent className="w-full p-0" align="start">
          <div className="max-h-64 overflow-auto">
            {specialtiesArray.length === 0 ? (
              <div className="p-4 text-sm text-muted-foreground">
                No specialties found.
              </div>
            ) : (
              <div className="p-1">
                {specialtiesArray.map((specialty: Specialty, index: number) => (
                  <div key={specialty.id}>
                    <div
                      className={cn(
                        "flex items-center space-x-2 p-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground rounded-sm",
                        selectedIds.includes(specialty.id) && "bg-accent"
                      )}
                      onClick={() => handleSelect(specialty.id)}
                    >
                      <div
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                          selectedIds.includes(specialty.id)
                            ? "bg-primary text-primary-foreground"
                            : "opacity-50"
                        )}
                      >
                        {selectedIds.includes(specialty.id) && (
                          <div className="h-2 w-2 bg-current rounded-full" />
                        )}
                      </div>
                      <span>{specialty.title}</span>
                    </div>
                    {index < specialtiesArray.length - 1 && (
                      <Separator className="my-1" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
