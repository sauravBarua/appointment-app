"use client";

import DoctorCard from "@/components/features/Doctor/DoctorCard";
import ScrollCategory from "@/components/features/Doctor/ScrollCategory";
import { useGetAllDoctorsQuery } from "@/redux/api/doctorApi";
import { IDoctor } from "@/types/doctor";
import { IMeta } from "@/types/common";
import { use } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Stethoscope, Users, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
// import DebugDoctors from "@/components/debug/DebugDoctors";

interface PropType {
  searchParams: Promise<{ specialties?: string }>;
}

const Doctors = ({ searchParams }: PropType) => {
  const params = use(searchParams);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10; // Use proper server-side pagination limit

  const { data, isLoading, error } = useGetAllDoctorsQuery({
    specialties: params.specialties || undefined,
    page: currentPage,
    limit: limit,
    searchTerm: searchTerm || undefined,
  });

  const doctors = data?.doctors || [];
  const meta = data?.meta as IMeta | undefined;

  // Server-side pagination data
  const totalDoctors = meta?.total || 0;
  const totalPages = Math.ceil(totalDoctors / limit);

  // Reset to first page when search term or specialty changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  // Reset to first page when specialty changes
  useEffect(() => {
    setCurrentPage(1);
  }, [params.specialties]);

  // Function to scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle page change with scroll to top
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    scrollToTop();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
        <div className="container mx-auto px-4 py-8">
          {/* Enhanced Professional Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary/10 to-teal-100 rounded-full mb-6 shadow-lg">
              <Stethoscope className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Find Your <span className="text-primary">Doctor</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Connect with qualified healthcare professionals and book
              appointments with confidence.
            </p>
          </div>

          <div className="flex justify-center items-center min-h-[400px]">
            <Card className="p-12 text-center shadow-lg bg-white/90 backdrop-blur-sm">
              <CardContent>
                <div className="relative mb-8">
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary/20 border-t-primary mx-auto"></div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/10 to-transparent animate-pulse"></div>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Loading Medical Professionals
                </h3>
                <p className="text-slate-600">
                  Please wait while we fetch our qualified doctors...
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
        <div className="container mx-auto px-4 py-8">
          {/* Enhanced Professional Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary/10 to-teal-100 rounded-full mb-6 shadow-lg">
              <Stethoscope className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Find Your <span className="text-primary">Doctor</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Connect with qualified healthcare professionals and book
              appointments with confidence.
            </p>
          </div>

          <div className="flex justify-center items-center min-h-[400px]">
            <Card className="p-12 text-center max-w-lg mx-auto shadow-lg bg-white/90 backdrop-blur-sm">
              <CardContent>
                <div className="text-red-500 mb-6">
                  <div className="relative">
                    <Search className="h-16 w-16 mx-auto opacity-30" />
                    <div className="absolute inset-0 animate-ping">
                      <Search className="h-16 w-16 mx-auto opacity-10" />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Service Temporarily Unavailable
                </h3>
                <p className="text-lg text-slate-600 mb-6">
                  We&apos;re experiencing technical difficulties loading our
                  medical professionals. Please try again in a few moments.
                </p>
                <Button
                  variant="outline"
                  onClick={() => window.location.reload()}
                  className="px-6 py-3"
                >
                  Retry Loading
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
      {/* <DebugDoctors /> */}
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Professional Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary/10 to-teal-100 rounded-full mb-6 shadow-lg">
            <Stethoscope className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Find Your <span className="text-primary">Doctor</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Connect with qualified healthcare professionals and book
            appointments with confidence. Your health journey starts with the
            right medical expertise.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {totalDoctors > 0 ? `${totalDoctors}` : "500+"}
              </div>
              <div className="text-sm text-slate-600">Verified Doctors</div>
            </div>
            <div className="w-px h-8 bg-slate-300 hidden sm:block"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-slate-600">Specializations</div>
            </div>
            <div className="w-px h-8 bg-slate-300 hidden sm:block"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-slate-600">Available Booking</div>
            </div>
          </div>
        </div>
        {/* Enhanced Search and Filter Section */}
        <Card className="mb-10 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              {/* Enhanced Search Bar */}
              <div className="relative flex-1 max-w-2xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Search by doctor name, specialty, qualification, or hospital..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-12 h-14 text-lg border-2 border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl shadow-sm"
                />
              </div>

              {/* Enhanced Results Counter */}
              <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-base font-semibold text-slate-700">
                  {totalDoctors} {totalDoctors === 1 ? "Doctor" : "Doctors"}
                </span>
                <span className="text-slate-500">Available</span>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Enhanced Specialty Filter */}
        <div className="mb-12">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Filter by Specialty
            </h3>
            <p className="text-slate-600 text-sm">
              Choose from our wide range of medical specializations
            </p>
          </div>
          <ScrollCategory specialties={params.specialties} />
        </div>
        {/* Enhanced Doctors Grid */}
        <div className="space-y-8">
          {doctors.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  Available Doctors
                </h2>
                <div className="text-sm text-slate-500">
                  Showing {(currentPage - 1) * limit + 1}-
                  {Math.min(currentPage * limit, totalDoctors)} of{" "}
                  {totalDoctors} doctors
                </div>
              </div>
              {doctors.map((doctor: IDoctor) => (
                <Card
                  key={doctor.id}
                  className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:scale-[1.01]"
                >
                  <CardContent className="p-0">
                    <DoctorCard doctor={doctor} />
                  </CardContent>
                </Card>
              ))}

              {/* Enhanced Pagination Controls */}
              {totalPages > 1 && (
                <Card className="mt-12 bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div className="text-sm text-slate-600">
                        Page {currentPage} of {totalPages} ({totalDoctors} total
                        doctors)
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          onClick={() => {
                            const newPage = Math.max(currentPage - 1, 1);
                            handlePageChange(newPage);
                          }}
                          disabled={currentPage === 1}
                          className="px-4 py-2 hover:bg-primary/10 cursor-pointer"
                        >
                          Previous
                        </Button>

                        <div className="flex gap-1">
                          {(() => {
                            const maxVisiblePages = 5;
                            let startPage = Math.max(
                              1,
                              currentPage - Math.floor(maxVisiblePages / 2)
                            );
                            const endPage = Math.min(
                              totalPages,
                              startPage + maxVisiblePages - 1
                            );

                            if (endPage - startPage + 1 < maxVisiblePages) {
                              startPage = Math.max(
                                1,
                                endPage - maxVisiblePages + 1
                              );
                            }

                            const pages = [];

                            if (startPage > 1) {
                              pages.push(
                                <Button
                                  key={1}
                                  variant="outline"
                                  onClick={() => handlePageChange(1)}
                                  className="w-10 h-10 p-0 cursor-pointer"
                                >
                                  1
                                </Button>
                              );
                              if (startPage > 2) {
                                pages.push(
                                  <span key="ellipsis1" className="px-2">
                                    ...
                                  </span>
                                );
                              }
                            }

                            for (let i = startPage; i <= endPage; i++) {
                              pages.push(
                                <Button
                                  key={i}
                                  variant={
                                    currentPage === i ? "default" : "outline"
                                  }
                                  onClick={() => handlePageChange(i)}
                                  className="w-10 h-10 p-0 cursor-pointer"
                                >
                                  {i}
                                </Button>
                              );
                            }

                            if (endPage < totalPages) {
                              if (endPage < totalPages - 1) {
                                pages.push(
                                  <span key="ellipsis2" className="px-2">
                                    ...
                                  </span>
                                );
                              }
                              pages.push(
                                <Button
                                  key={totalPages}
                                  variant="outline"
                                  onClick={() => handlePageChange(totalPages)}
                                  className="w-10 h-10 p-0 cursor-pointer"
                                >
                                  {totalPages}
                                </Button>
                              );
                            }

                            return pages;
                          })()}
                        </div>

                        <Button
                          variant="outline"
                          onClick={() => {
                            const newPage = Math.min(
                              currentPage + 1,
                              totalPages
                            );
                            handlePageChange(newPage);
                          }}
                          disabled={currentPage === totalPages}
                          className="px-4 py-2 hover:bg-primary/10 cursor-pointer"
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card className="p-16 text-center shadow-lg bg-white/90 backdrop-blur-sm">
              <CardContent>
                <div className="text-slate-400 mb-6">
                  <Search className="h-20 w-20 mx-auto opacity-30" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  No Doctors Found
                </h3>
                <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
                  {searchTerm || params.specialties
                    ? `We couldn't find any doctors matching your search criteria${
                        totalDoctors > 0 ? ` on page ${currentPage}` : ""
                      }. Try broadening your search or check back later.`
                    : "Our medical professionals are currently unavailable. Please check back shortly."}
                </p>
                {(searchTerm || params.specialties) && (
                  <div className="space-y-4">
                    <Button
                      variant="default"
                      onClick={() => {
                        setSearchTerm("");
                        setCurrentPage(1);
                        window.location.href = "/doctors";
                      }}
                      className="bg-primary hover:bg-primary/90 px-8 py-3"
                    >
                      View All Doctors
                    </Button>
                    <p className="text-sm text-slate-500">
                      Or try searching with different keywords
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
        {/* Enhanced Professional Footer Info */}
        {doctors.length > 0 && (
          <div className="mt-16 text-center">
            <Card className="bg-gradient-to-r from-primary/5 to-teal-50 border-0 shadow-sm">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-slate-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      All doctors are verified professionals
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      Valid medical licenses confirmed
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium">
                      Secure appointment booking
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-4">
                  Your health and safety are our top priorities. Book with
                  confidence.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;
