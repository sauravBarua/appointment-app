export interface IAdmin {
  id: string;
  name: string;
  address: string | null;
  profileImg: string | null;
  contactNumber: string;
  isDeleted: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    email: string;
  };
}
