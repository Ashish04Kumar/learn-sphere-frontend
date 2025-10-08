import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { CheckCircle, PlayCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  useCompleteCourseMutation,
  useGetCourseProgressQuery,
  useIncompleteCourseMutation,
  useUpdateLectureProgressMutation,
} from "@/features/api/courseProgressApi";
import { useParams } from "react-router-dom";
import { getPlayableUrl } from "./CourseDetail";
import { toast } from "sonner";

const CourseProgress = () => {
  const [currentLecture, setCurrentLecture] = useState(null);

  const params = useParams();
  const courseId = params.courseId;
  const { data, isLoading, isError, refetch } =
    useGetCourseProgressQuery(courseId);

  const [updateLectureProgress] = useUpdateLectureProgressMutation();
  const [
    completeCourse,
    { data: markCompleteData, isSuccess: completedSuccess },
  ] = useCompleteCourseMutation();

  const [
    incompleteCourse,
    { data: markIncompleteData, isSuccess: incompletedSuccess },
  ] = useIncompleteCourseMutation();

  let courseDetails, progress, completed;
  let initialLecture;

  if (data !== undefined) {
    ({ courseDetails, progress, completed } = data.data);
    initialLecture =
      currentLecture || (courseDetails.lectures && courseDetails.lectures[0]);
  }

  const isLectureCompleted = (lectureId) => {
    return progress.some((prog) => {
      return prog.lectureId === lectureId && prog.viewed;
    });
  };

  const handleSelectLecture = (lecture) => {
    setCurrentLecture(lecture);
    handleL
  };

  const updateLectureProgressHandler = async (lectureId) => {
    await updateLectureProgress({ courseId, lectureId });
    refetch();
  };

  const handleCompleteCourse = async () => {
    await completeCourse(courseId);
    refetch();
  };

  const handleIncompleteCourse = async () => {
    await incompleteCourse(courseId);
    refetch();
  };

  useEffect(() => {
    if (isError) {
      // return <p>Failed to load course details</p>;
      console.log("Failed to load course details");
    }
    if (isLoading) {
      // return <p>Loading...</p>;
      console.log("Loading...");
    }
    if (completedSuccess) {
      toast.success(markCompleteData.message);
    }
    if (incompletedSuccess) {
      toast.success(markIncompleteData.message);

    }
  }, [isError, isLoading, completedSuccess, incompletedSuccess]);


  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="justify-between flex mb-4">
        <h1 className="text-2xl font-bold">{courseDetails?.courseTitle}</h1>
        <Button
          onClick={completed ? handleIncompleteCourse : handleCompleteCourse}
          variant={completed ? "outline" : "default"}
        >
          {completed ? (
            <div className="flex items-center gap-2">
              <CheckCircle />
              <span>Completed</span>
            </div>
          ) : (
            <>Mark as Completed</>
          )}
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Video Section */}
        <div className="flex-1 md:w-3/5 h-fit rounded-lg shadow-lg p-4">
          <div>
            <video
              key={currentLecture?._id || initialLecture?._id}
              controls
              className="w-full h-auto md:rounded-lg"
              onPlay={() =>
                updateLectureProgressHandler(
                  currentLecture?._id || initialLecture?._id
                )
              }
            >
              <source
                src={getPlayableUrl(
                  currentLecture?.videoUrl || initialLecture?.videoUrl
                )}
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
          {/* Display current lecture watching title */}
          <div className="mt-2">
            <h3 className="font-medium text-lg">
              {`Lecture ${
                courseDetails?.lectures.findIndex(
                  (lecture) =>
                    lecture._id === (currentLecture?._id || initialLecture._id)
                ) + 1
              } : ${
                currentLecture?.lectureTitle || initialLecture?.lectureTitle
              }`}
            </h3>
          </div>
        </div>
        <div className="flex flex-col w-full md:w-2/5 border-t md:border-t-0 md:border-l border-gray-200 md:pl-4 pt-4 md:pt-0">
          <h2 className="font-semibold text-xl mb-4">Course Lecture</h2>
          <div className="flex-1 overflow-y-auto">
            {courseDetails?.lectures.map((lecture, idx) => {
              return (
                <Card
                  onClick={() => handleSelectLecture(lecture)}
                  key={lecture._id}
                  className={`mb-3 hover:cursor-pointer transition transform ${
                    lecture?._id === currentLecture?._id
                      ? "bg-gray-200 dark:bg-gray-800"
                      : ""
                  }`}
                >
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center">
                      {isLectureCompleted(lecture._id) ? (
                        <CheckCircle
                          size={24}
                          className="text-green-500 mr-2"
                        />
                      ) : (
                        <PlayCircle size={24} className="text-gray-500 mr-2" />
                      )}
                      <div>
                        <CardTitle className="text-lg font-medium">
                          {lecture.lectureTitle}
                        </CardTitle>
                      </div>
                    </div>

                    {isLectureCompleted(lecture._id) && (
                      <Badge
                        variant={"outline"}
                        className="bg-green-200 text-green-600"
                      >
                        Completed
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseProgress;
