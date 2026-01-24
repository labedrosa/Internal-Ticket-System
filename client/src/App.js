import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import ShellLayout from "./components/ShellLayout";

import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import TicketList from "./pages/TicketList";
import CreateTicket from "./pages/CreateTicket";
import TicketDetails from "./pages/TicketDetails";

const withShell = (Page) => {
  return function WrappedPage() {
    return (
      <ProtectedRoute>
        <ShellLayout>
          <Page />
        </ShellLayout>
      </ProtectedRoute>
    );
  };
};

const WrappedDashboard = withShell(Dashboard);
const WrappedTicketList = withShell(TicketList);
const WrappedCreateTicket = withShell(CreateTicket);
const WrappedTicketDetails = withShell(TicketDetails);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route path="/" element={<WrappedDashboard />} />
          <Route path="/tickets" element={<WrappedTicketList />} />
          <Route path="/tickets/new" element={<WrappedCreateTicket />} />
          <Route path="/tickets/:id" element={<WrappedTicketDetails />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

