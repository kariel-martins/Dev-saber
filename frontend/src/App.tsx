import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/HomePage";
import { MyPollsPage } from "./pages/MyPollPage";
import { CreatePollPage } from "./pages/CreatePollPage";
import { CreateAccountPage } from "./pages/CreateAccountPage";
import { ProfilePage } from "./pages/ProfilePage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LoginPage } from "./pages/LoginPage";
import { AwaitPage } from "./pages/awaitPage";
import { SuccessPage } from "./pages/SuccessPage";
import { ForgotPassword } from "./pages/forgotPasswordPage";
import { ResetPassword } from "./pages/resetPasswordPage";
import { AuthProvider } from "./contexts/authContext";
import { PrivateRoute } from "./hooks/use-private-route";
import { PollDetails } from "./pages/PollDetails";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/signIn" element={<LoginPage />} />
            <Route path="/signUp" element={<CreateAccountPage />} />

            <Route path="/await-page" element={<AwaitPage />} />
           

            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route path="/poll/:poll_id" element={<PollDetails />} />

            <Route element={<PrivateRoute />}>
              <Route path="/my-polls" element={<MyPollsPage />} />
              <Route
                path="/create-poll/:user_id"
                element={<CreatePollPage />}
              />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/success-page" element={<SuccessPage />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
