"use server";

type PatientData = {
  email: string;
  password: string;
  patient: {
    name: string;
    contactNumber: string;
  };
};

export const registerPatient = async (data: PatientData) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/user/create-patient`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      cache: "no-store",
    }
  );

  const patientInfo = await res.json();
  return patientInfo;
};
