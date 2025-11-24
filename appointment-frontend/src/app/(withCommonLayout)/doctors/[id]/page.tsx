"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import DoctorScheduleSlots from "../components/DoctorScheduleSlots";
import { useGetDoctorQuery } from "@/redux/api/doctorApi";
import { use } from "react";
import {
  Stethoscope,
  Phone,
  GraduationCap,
  Briefcase,
  Clock,
  Award,
  CheckCircle,
} from "lucide-react";

type PropTypes = {
  params: Promise<{
    id: string;
  }>;
};

const DoctorsProfilePage = ({ params }: PropTypes) => {
  const { id } = use(params);
  const { data, isLoading, error } = useGetDoctorQuery(id);
  const doctor = data?.data;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center min-h-[500px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-lg text-slate-600">
                Loading doctor profile...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center min-h-[500px]">
            <div className="text-center">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <p className="text-lg text-red-600 font-medium">
                  Error loading doctor profile
                </p>
                <p className="text-red-500 mt-2">Please try again later.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const specialties =
    doctor.doctorSpecialties?.map(
      (ds: { specialties: { title: string } }) => ds.specialties.title
    ) || [];

  const placeholder =
    "https://static.vecteezy.com/system/resources/thumbnails/026/489/224/small_2x/muslim-malay-woman-doctor-in-hospital-with-copy-space-ai-generated-photo.jpg";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 p-3 rounded-full">
              <Stethoscope className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Doctor Profile
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Professional medical care with expertise and compassion
          </p>
        </div>

        {/* Main Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden mb-8">
          <div className="p-6 md:p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Doctor Image */}
              <div className="flex-shrink-0">
                <div className="relative w-48 h-48 lg:w-56 lg:h-56 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10 mx-auto lg:mx-0">
                  <Image
                    src={doctor?.profileImg || placeholder}
                    alt={`${doctor?.name}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 192px, 224px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-green-500 hover:bg-green-600 text-white border-0">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Available
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Doctor Information */}
              <div className="flex-1 space-y-6">
                {/* Header Info */}
                <div className="text-center lg:text-left">
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                    {doctor?.name}
                  </h2>
                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
                    <Stethoscope className="h-5 w-5 text-primary" />
                    <span className="text-lg font-medium text-primary">
                      {doctor?.designation || "Medical Professional"}
                    </span>
                  </div>

                  {/* Specialties */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-4">
                    {specialties.length > 0 ? (
                      specialties.map((sp: string) => (
                        <Badge
                          key={sp}
                          variant="secondary"
                          className="bg-blue-50 text-blue-700 border-blue-200"
                        >
                          {sp}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-slate-500 text-sm italic">
                        No specialties listed
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Briefcase className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600">
                        Working at
                      </p>
                      <p className="font-semibold text-slate-900">
                        {doctor?.currentWorkingPlace || "Not specified"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <Phone className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600">
                        Contact
                      </p>
                      <p className="font-semibold text-slate-900">
                        {doctor?.contactNumber || "Not available"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-500 p-3 rounded-xl">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-600 mb-1">
                    Experience
                  </p>
                  <p className="text-2xl font-bold text-blue-900">
                    {doctor?.experience}+ <span className="text-lg">Years</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-500 p-3 rounded-xl">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-green-600 mb-1">
                    Qualification
                  </p>
                  <p className="text-lg font-bold text-green-900 leading-tight">
                    {doctor?.qualification || "Not specified"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-orange-500 p-3 rounded-xl">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-orange-600 mb-1">
                    Status
                  </p>
                  <p className="text-lg font-bold text-orange-900">
                    Verified Doctor
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointment Scheduling Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Schedule an Appointment
              </h3>
              <p className="text-slate-600">
                Choose your preferred time slot for consultation
              </p>
            </div>
            <DoctorScheduleSlots id={doctor.id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorsProfilePage;
