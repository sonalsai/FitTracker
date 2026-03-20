import Box from "@mui/material/Box";
import "./App.css";
import Header from "./components/Header";
import MenuBar from "./components/MenuBar";
import Home from "./Pages/Home";

function App() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "16px",
      }}
    >
      <Header />
      <Home />
      <MenuBar />
    </Box>
  );
}

export default App;
