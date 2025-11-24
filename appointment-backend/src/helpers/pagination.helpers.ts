import { IPaginationOptions, IPaginationResult } from "../interfaces";

const calculatePagination = (
  options: Partial<IPaginationOptions> = {}
): IPaginationResult => {
  // If no pagination options are provided, return values that indicate no pagination
  const hasPaginationParams =
    options.page !== undefined || options.limit !== undefined;

  const page = Number(options.page || 1);
  const limit = hasPaginationParams ? Number(options.limit || 10) : undefined;
  const skip = limit ? (page - 1) * limit : 0;

  const sortBy = options.sortBy || "createdAt";
  const sortOrder = options.sortOrder || "desc";

  return {
    page,
    limit,
    skip,
    sortBy,
    sortOrder,
  };
};

export const paginationHelpers = {
  calculatePagination,
};
