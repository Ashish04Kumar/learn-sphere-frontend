import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,
} from "@/features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const CourseTab = () => {
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.courseId;
  const isPublished = true;

  const {
    data: courseIdData,
    isLoading: courseIdLoading,
    refetch,
  } = useGetCourseByIdQuery(courseId);
  const course = courseIdData?.course;

  console.log("87i67u6yt",courseIdData);

  const [editCourse, { data, isLoading, isSuccess, error }] =
    useEditCourseMutation();

  const [
    publishCourse,
    { data: publishCourseData, isLoading: publishCourseLoading },
  ] = usePublishCourseMutation();

  useEffect(() => {
    refetch();
  }, [refetch]);

  const [input, setInput] = useState({
    courseTitle: "",
    subTitle: "",
    description: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });

  const [previewThumbnail, setPreviewThumbnail] = useState("");

  useEffect(() => {
    if (course && Object.keys(course).length > 0) {
      setInput({
        courseTitle: course.courseTitle,
        subTitle: course.subTitle,
        description: course.description,
        category: course.category,
        courseLevel: course.courseLevel,
        coursePrice: course.coursePrice,
        courseThumbnail: "",
      });

      if (course.courseThumbnail) {
        setPreviewThumbnail(course.courseThumbnail);
      }
    }
  }, [course]);

  useEffect(() => {
    console.log("input state updated:", course);
  }, [input, course]);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const selectCategory = (value) => {
    setInput((prev) => ({ ...prev, category: value }));
  };

  const selectCourseLevel = (value) => {
    setInput((prev) => ({ ...prev, courseLevel: value }));
  };

  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput((prev) => ({ ...prev, courseThumbnail: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewThumbnail(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateCourseHandler = async () => {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("subTitle", input.subTitle);
    formData.append("description", input.description);
    formData.append("category", input.category);
    formData.append("courseLevel", input.courseLevel);
    formData.append("coursePrice", input.coursePrice);
    formData.append("courseThumbnail", input.courseThumbnail);
    await editCourse({ formData, courseId });
  };

  const publishStatusHandler = async (query) => {
    try {
      const response = await publishCourse({ courseId, query });
      if (response.data) {
        toast.success(
          response.data.message || "Course publish status updated successfully."
        );
        refetch();
      }
    } catch (error) {
      toast.error("Failed to update publish status.");
    }
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Course updated successfully.");
    }
    if (error) {
      toast.error(error?.data?.message || "Failed to update course.");
    }
  }, [isSuccess, error, data, error?.data?.message]);

  if (courseIdLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span className="ml-2">Loading course...</span>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between">
        <div>
          <CardTitle>Basic course information</CardTitle>
          <CardDescription className="mt-2">
            Make changes to your courses here. Click save when you're done.
          </CardDescription>
        </div>
        <div className="space-x-2">
          <Button
            disabled={course?.lectures?.length === 0}
            variant="outline"
            onClick={() =>
              publishStatusHandler(course?.isPublished ? "false" : "true")
            }
          >
            {course?.isPublished ? "Unpublish" : "Publish"}
          </Button>
          <Button>Remove Course</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mt-5 space-y-4">
          <Label>Course Title</Label>
          <Input
            type="text"
            name="courseTitle"
            value={input.courseTitle || ""}
            onChange={changeEventHandler}
            placeholder="Ex. Fullstack developer"
          />
        </div>

        <div className="mt-5 space-y-4">
          <Label>Subtitle</Label>
          <Input
            type="text"
            name="subTitle"
            value={input.subTitle || ""}
            onChange={changeEventHandler}
            placeholder="Ex. Become a fullstack developer from zero to hero"
          />
        </div>

        <div className="mt-5 space-y-4">
          <Label>Description</Label>
          <RichTextEditor input={input} setInput={setInput} />
        </div>

        <div className="flex items-center gap-5 mt-4">
          <div>
            <Label>Category</Label>
            <Select value={input.category} onValueChange={selectCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Next JS">Next JS</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="HTML">HTML</SelectItem>
                <SelectItem value="Node Js">Node Js</SelectItem>
                <SelectItem value="Mongo DB">Mongo DB</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Course Level</Label>
            <Select value={input.courseLevel} onValueChange={selectCourseLevel}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select course level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Advance">Advance</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Price (INR)</Label>
            <Input
              type="number"
              name="coursePrice"
              value={input.coursePrice || ""}
              onChange={changeEventHandler}
              placeholder="e.g. 299"
              className="w-fit"
            />
          </div>
        </div>

        <div className="mt-4">
          <Label>Course Thumbnail</Label>
          <Input
            type="file"
            accept="image/*"
            onChange={selectThumbnail}
            className="w-fit"
          />
          {previewThumbnail && (
            <img
              className="my-2 w-64 rounded shadow"
              alt="course-thumbnail"
              src={previewThumbnail}
            />
          )}
        </div>

        <div className="flex gap-2 mt-5">
          <Button variant="outline" onClick={() => navigate("/admin/course")}>
            Cancel
          </Button>
          <Button disabled={isLoading} onClick={updateCourseHandler}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
              </>
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseTab;
