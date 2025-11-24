"use client";

import {
  useGetMYProfileQuery,
  useUpdateMYProfileMutation,
} from "@/redux/api/myProfile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import React, { useState } from "react";
import DoctorInformation from "./components/DoctorInformations";
import { Upload, Edit } from "lucide-react";
import ProfileUpdateModal from "./components/ProfileUpdateModal";

const Profile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, isLoading } = useGetMYProfileQuery(undefined);
  const [updateMYProfile, { isLoading: updating }] =
    useUpdateMYProfileMutation();

  const fileUploadHandler = (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("data", JSON.stringify({}));

    updateMYProfile(formData);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center p-8">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }
  return (
    <>
      {data?.data?.id && (
        <ProfileUpdateModal
          open={isModalOpen}
          setOpen={setIsModalOpen}
          id={data.data.id}
        />
      )}{" "}
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Doctor Profile
          </h1>
          <p className="text-slate-600">
            Manage your professional profile and personal information
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Photo & Quick Actions Section */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Photo Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-center">
                  Profile Photo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="relative">
                  <div className="relative w-full h-full">
                    <Image
                      height={320}
                      width={320}
                      src={data?.data?.profileImg || "/images/doctor.png"}
                      alt="Doctor Profile Photo"
                      className="object-cover w-full h-full rounded-lg"
                      priority
                    />
                  </div>
                </div>

                {/* Doctor Info Summary */}
                <div className="text-center space-y-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    {data?.data?.name || "Dr. [Name]"}
                  </h3>
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary"
                  >
                    {data?.data?.designation || "Medical Professional"}
                  </Badge>
                  {data?.data?.averageRating && (
                    <div className="flex items-center justify-center space-x-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(data.data.averageRating || 0)
                                ? "text-yellow-400 fill-current"
                                : "text-slate-300"
                            }`}
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm font-medium text-slate-600">
                        {data.data.averageRating.toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Photo Upload Section */}
                {updating ? (
                  <div className="text-center py-8">
                    <div className="inline-flex items-center px-4 py-2 font-medium text-sm text-primary bg-primary/10 rounded-lg">
                      <Upload className="h-4 w-4 mr-2 animate-spin" />
                      Uploading...
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Label
                      htmlFor="file-upload"
                      className="text-sm font-medium text-slate-700"
                    >
                      Update Profile Photo
                    </Label>
                    <div className="relative">
                      <Input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            fileUploadHandler(file);
                          }
                        }}
                        className="cursor-pointer file:cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                      />
                    </div>
                  </div>
                )}

                <Button
                  className="w-full cursor-pointer hover:shadow-md transition-all duration-200"
                  size="lg"
                  onClick={() => {
                    if (data?.data?.id) {
                      setIsModalOpen(true);
                    } else {
                      console.error("No doctor ID available");
                    }
                  }}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile Information
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Doctor Information Section */}
          <div className="lg:col-span-2">
            <DoctorInformation data={data} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
