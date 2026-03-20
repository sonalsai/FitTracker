import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import HomeIcon from "@mui/icons-material/Home";
import AnalyticsIcon from "@mui/icons-material/Analytics";

const MenuBar = () => {
  return (
    <Box
      sx={{
        background: "var(--color2)",
        width: "60%",
        alignContent: "center",
        position: "absolute",
        bottom: "32px",
        height: "42px",
        borderRadius: "40px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <IconButton
          sx={{
            color: "var(--color1)",
            width: "auto",
          }}
        >
          <HomeIcon />
        </IconButton>
        <IconButton
          sx={{
            color: "var(--color1)",
            width: "auto",
          }}
        >
          <AnalyticsIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default MenuBar;
