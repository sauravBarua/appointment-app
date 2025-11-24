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
import AdminInformation from "./components/AdminInformation";
import { Upload, Edit, Shield } from "lucide-react";
import AdminProfileUpdateModal from "./components/AdminProfileUpdateModal";
const AdminProfile = () => {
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
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-slate-600">Loading admin profile...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {" "}
      {data?.data?.id && (
        <AdminProfileUpdateModal open={isModalOpen} setOpen={setIsModalOpen} />
      )}
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary/10 p-3 rounded-full">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Administrator Profile
              </h1>
              <p className="text-slate-600">
                Manage your administrative profile and system access
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Photo & Quick Actions Section */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Photo Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-center flex items-center justify-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Admin Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="relative">
                  <div className="relative w-full h-full">
                    <Image
                      height={320}
                      width={320}
                      src={data?.data?.profileImg || "/images/doctor.png"}
                      alt="Admin Profile Photo"
                      className="object-cover w-full h-full rounded-lg"
                      priority
                    />
                  </div>
                </div>

                {/* Admin Info Summary */}
                <div className="text-center space-y-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    {data?.data?.name || "Administrator"}
                  </h3>
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary font-medium"
                  >
                    System Administrator
                  </Badge>

                  {/* Status Badge */}
                  <div className="flex justify-center">
                    <Badge
                      className={`${
                        data?.data?.status === "ACTIVE"
                          ? "bg-green-100 text-green-800 border-green-200"
                          : "bg-yellow-100 text-yellow-800 border-yellow-200"
                      }`}
                    >
                      {data?.data?.status || "Active"}
                    </Badge>
                  </div>
                </div>

                <Separator />

                {/* Photo Upload Section */}
                {updating ? (
                  <div className="text-center py-8">
                    <div className="inline-flex items-center px-4 py-2 font-medium text-sm text-primary bg-primary/10 rounded-lg">
                      <Upload className="h-4 w-4 mr-2 animate-spin" />
                      Updating profile...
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
                      console.error("No admin ID available");
                    }
                  }}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile Information
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Admin Information Section */}
          <div className="lg:col-span-2">
            <AdminInformation data={data} />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminProfile;
