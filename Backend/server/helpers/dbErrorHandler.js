// Turns Mongoose/MongoDB errors into a readable message for API responses.
const getErrorMessage = (err) => {
  if (err.code === 11000 || err.code === 11001) {
    const field = err.keyValue ? Object.keys(err.keyValue)[0] : "Field";
    return `${field} already exists`;
  }
  if (err.name === "ValidationError") {
    return Object.values(err.errors).map((e) => e.message).join(", ");
  }
  if (err.name === "CastError") {
    return `Invalid ${err.path}: ${err.value}`;
  }
  return err.message || "Something went wrong";
};

export default { getErrorMessage };
