import { Navigate, Route, Routes } from "react-router-dom";
import FeedScreen from "./screens/feed/FeedScreen";
import StackScreen from "./screens/stack/StackScreen";
import AIDashboardScreen from "./screens/ai-dashboard/AIDashboardScreen";
import CreatorStudioScreen from "./screens/creator-studio/CreatorStudioScreen";
import OnboardingScreen from "./screens/auth/OnboardingScreen";
import { AppShell } from "./components/layout/AppShell";

const App = () => (
  <AppShell>
    <Routes>
      <Route path="/" element={<Navigate to="/feed" />} />
      <Route path="/feed" element={<FeedScreen />} />
      <Route path="/stack/:stackId" element={<StackScreen />} />
      <Route path="/ai" element={<AIDashboardScreen />} />
      <Route path="/creator" element={<CreatorStudioScreen />} />
      <Route path="/onboarding" element={<OnboardingScreen />} />
    </Routes>
  </AppShell>
);

export default App;
