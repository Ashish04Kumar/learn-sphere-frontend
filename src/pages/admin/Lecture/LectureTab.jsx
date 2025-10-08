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
import { Switch } from "@/components/ui/switch";
import React, { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import axios from "axios";
import {
  useEditLectureMutation,
  useGetLectureByIdQuery,
  useRemoveLectureMutation,
} from "@/features/api/courseApi";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";

const LectureTab = () => {
  const [title, setTitle] = useState("");
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [isFree, setIsFree] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [btnDisable, setBtnDisable] = useState(true);
  const params = useParams();

  const [editLecture, { data, isError, error, isSuccess, isLoading }] =
    useEditLectureMutation();

  const [
    removeLecture,
    {
      data: removeLectureData,
      isLoading: removeLectureLoading,
      isSuccess: removeLectureSuccess,
    },
  ] = useRemoveLectureMutation();

  const { data: lectureData, refetch } = useGetLectureByIdQuery(
    params.lectureId
  );
  const lecture = lectureData?.lecture;

  useEffect(() => {
    if (lecture) {
      setTitle(lecture.lectureTitle);
      setIsFree(lecture.isPreviewFree);
      setUploadVideoInfo(lecture.videoInfo);
    }
    refetch();
  }, [lecture]);

  const fileChangeHandler = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      //multer me bhi humne (upload.single("file")
      formData.append("file", file);
      setMediaProgress(true);
      try {
        const resp = await axios.post(
          `${import.meta.env.VITE_MEDIA_API}/upload-Video`,
          formData,
          {
            onUploadProgress: ({ loaded, total }) => {
              setUploadProgress(Math.round((loaded * 100) / total));
            },
          }
        );
        if (resp.data.success) {
          setUploadVideoInfo({
            videoUrl: resp.data.data.url,
            publicId: resp.data.data.public_id,
          });
          setBtnDisable(false);
          toast.success(resp.data.message);
        }
      } catch (err) {
        console.log(err);
        toast.error("Video upload failed");
      } finally {
        setMediaProgress(false);
      }
    }
  };

  const editLectureHandler = async () => {
    await editLecture({
      lectureTitle: title,
      videoInfo: uploadVideoInfo,
      isPreviewFree: isFree,
      courseId: params.courseId,
      lectureId: params.lectureId,
    });
  };

  const removeLectureHandler = async () => {
    const resp = await removeLecture(params.lectureId);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message);
    }
    if (isError) {
      toast.error(error.data.message || "Failed to edit lecture");
    }
  }, [error, isSuccess]);

  useEffect(() => {
    if (removeLectureSuccess) {
      toast.success(removeLectureData.message);
    }
  }, [removeLectureSuccess]);

  return (
    <Card>
      <CardHeader className="flex justify-between">
        <div>
          <CardTitle>Edit Lecture</CardTitle>
          <CardDescription className="mt-2 mb-2">
            Make Changes an click save when you are done
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button
            disabled={removeLectureLoading}
            variant="destructive"
            onClick={removeLectureHandler}
          >
            {removeLectureLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
              </>
            ) : (
              "Remove Lecture"
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div>
          <Label>Title</Label>
          <Input
            type="text"
            placeholder="Ex. Introduction to Javascript"
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            value={title || ""}
          />
        </div>
        <div className="my-5">
          <Label>
            Video <span className="text-red-500">*</span>
          </Label>
          <Input
            type="file"
            accept="video/*"
            onChange={fileChangeHandler}
            placeholder="Ex. Introduction to Javascript"
            className="w-fit"
          />
        </div>
        <div className="flex items-center space-x-2 my-5">
          <Switch
            checked={isFree}
            id="free_video"
            onCheckedChange={(checked) => setIsFree(checked)}
          />
          <Label htmlFor="free_video">Is this video FREE</Label>
        </div>

        {mediaProgress && (
          <div className="my-4">
            <Progress value={uploadProgress} />
            <p>{uploadProgress}% uploaded</p>
          </div>
        )}
        <div className="mt-4 ">
          <Button disabled={isLoading} onClick={editLectureHandler}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
              </>
            ) : (
              "Update Lecture"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default LectureTab;
