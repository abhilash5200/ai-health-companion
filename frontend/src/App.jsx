import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import FloatingAssistant from "./components/FloatingAssistant";

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <FloatingAssistant />
    </BrowserRouter>
  );
}

export default App;