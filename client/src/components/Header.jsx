import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const Header = () => {
  return (
    <Box
      sx={{
        padding: "8px",
        background: "var(--color2)",
        color: "var(--color1)",
        width: "100%",
      }}
    >
      <Typography
        sx={{
          fontFamily: "var(--font-inter)",
          fontSize: "32px",
          fontWeight: "800",
          letterSpacing: "1px",
        }}
      >
        FIT TRACKER
      </Typography>
    </Box>
  );
};

export default Header;
