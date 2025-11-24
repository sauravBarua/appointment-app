import { IDoctor } from "@/types/doctor";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, GraduationCap, Stethoscope } from "lucide-react";

const DoctorCard = ({ doctor }: { doctor: IDoctor }) => {
  const placeholder =
    "https://static.vecteezy.com/system/resources/thumbnails/026/489/224/small_2x/muslim-malay-woman-doctor-in-hospital-with-copy-space-ai-generated-photo.jpg";

  return (
    <div className="rounded-2xl overflow-hidden transition-all duration-500 group">
      <div className="p-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Enhanced Doctor Image */}
          <div className="flex-shrink-0">
            <div className="relative w-36 h-36 lg:w-44 lg:h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-teal-100 shadow-lg group-hover:shadow-xl transition-all duration-300">
              <Image
                src={doctor?.profileImg || placeholder}
                alt={`Dr. ${doctor?.name}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 144px, 176px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60" />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm">
                <Stethoscope className="h-4 w-4 text-primary" />
              </div>
            </div>
          </div>

          {/* Enhanced Doctor Information */}
          <div className="flex-1 space-y-6">
            {/* Enhanced Header */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors duration-300">
                    {doctor?.name?.startsWith("Dr.")
                      ? doctor.name
                      : `Dr. ${doctor?.name}`}
                  </h3>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full">
                      <Stethoscope className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold text-primary">
                        {doctor?.designation || "Medical Professional"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-green-50 text-green-700 border-green-200 px-3 py-1 text-sm font-medium"
                  >
                    ● Available Now
                  </Badge>
                  <Badge
                    variant="outline"
                    className="bg-blue-50 text-blue-700 border-blue-200 text-xs"
                  >
                    Verified Professional
                  </Badge>
                </div>
              </div>
            </div>

            {/* Enhanced Professional Details */}
            <div className="bg-slate-50/50 rounded-xl p-5 border border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Experience */}
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Clock className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-1">
                      Experience
                    </p>
                    <p className="text-lg font-bold text-slate-900">
                      {doctor?.experience}+ Years
                    </p>
                    <p className="text-xs text-slate-600">Clinical Practice</p>
                  </div>
                </div>

                {/* Qualification */}
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-1">
                      Qualification
                    </p>
                    <p className="text-lg font-bold text-slate-900">
                      {doctor?.qualification || "MBBS"}
                    </p>
                    <p className="text-xs text-slate-600">Medical Degree</p>
                  </div>
                </div>

                {/* Working Place */}
                <div className="flex items-start gap-3 sm:col-span-2">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <MapPin className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-1">
                      Hospital Affiliation
                    </p>
                    <p className="text-lg font-bold text-slate-900">
                      {doctor?.currentWorkingPlace || "Premier Medical Center"}
                    </p>
                    <p className="text-xs text-slate-600">
                      Primary Practice Location
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex justify-center sm:justify-end pt-6 border-t-2 border-slate-100">
              <Link href={`/doctors/${doctor.id}`}>
                <Button className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  View Profile & Book
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
