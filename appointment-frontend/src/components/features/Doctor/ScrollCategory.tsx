"use client";

import React from "react";
import { useGetAllSpecialtiesQuery } from "@/redux/api/speciality-api";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

interface Specialty {
  id: string;
  title: string;
}

const ScrollCategory = ({ specialties }: { specialties?: string }) => {
  const { data } = useGetAllSpecialtiesQuery(undefined);
  const [value, setValue] = React.useState(specialties || "");
  const router = useRouter();

  // Handle the API response structure - data might be nested or direct array
  const specialtiesArray = React.useMemo(() => {
    if (Array.isArray(data)) {
      return data;
    }
    return data?.data || [];
  }, [data]);

  const handleChange = (newValue: string) => {
    setValue(newValue);
    if (newValue) {
      router.push(`/doctors?specialties=${newValue}`);
    } else {
      router.push("/doctors");
    }
  };

  return (
    <div className="w-full bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-sm border mx-auto">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-3 p-2">
          <Button
            key="all"
            variant={!value ? "default" : "outline"}
            onClick={() => handleChange("")}
            className="font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105"
          >
            All Specialties
          </Button>
          {specialtiesArray?.map((specialty: Specialty) => (
            <Button
              key={specialty.id}
              variant={value === specialty.title ? "default" : "outline"}
              onClick={() => handleChange(specialty.title)}
              className="font-semibold whitespace-nowrap px-6 py-3 rounded-full transition-all duration-200 hover:scale-105"
            >
              {specialty.title}
            </Button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="mt-2" />
      </ScrollArea>
    </div>
  );
};

export default ScrollCategory;
