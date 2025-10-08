import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseCourseApi";
import { Navigate, useParams } from "react-router-dom";

const PurchasedCourseProtectedRoute = ({ children }) => {
  const { courseId } = useParams();
  const { data, isLoading } = useGetCourseDetailWithStatusQuery(courseId);
  if (isLoading) {
    return <p>loading...</p>;
  }

  return data?.purchased ? (
    children
  ) : (
    <Navigate to={`/course-detail/${courseId}`} />
  );
};

export default PurchasedCourseProtectedRoute;
