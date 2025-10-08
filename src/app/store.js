import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import rootReducer from "./rootReducer";
import { authApi } from "@/features/api/authApi";
import { courseApi } from "@/features/api/courseApi";
import { purchaseCourseApi } from "@/features/api/purchaseCourseApi";
import { courseProgressApi } from "@/features/api/courseProgressApi";

export const appStore = configureStore({
  reducer: rootReducer,
  middleware: (dM) =>
    dM().concat(
      authApi.middleware,
      courseApi.middleware,
      purchaseCourseApi.middleware,
      courseProgressApi.middleware
    ),
});

const initialisedApp = async () => {
  await appStore.dispatch(
    authApi.endpoints.loadUser.initiate(
      {},
      {
        forceRefetch: true,
      }
    )
  );
};

initialisedApp();
