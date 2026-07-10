import React from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./AppRoute.jsx";
import { AuthProvider } from "./features/auth/services/auth.context.jsx";
import { InterviewProvider } from "./features/interview/style/interview.context.jsx";

const App = () => {
  return (
    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router={router} />
      </InterviewProvider>
    </AuthProvider>
  );
};

export default App;