// General utility functions
export const formatDate = (date: Date | string) => {
  return new Date(date).toLocaleDateString();
};
