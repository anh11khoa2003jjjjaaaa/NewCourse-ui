import React from "react";
import { Box, Typography, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ErrorIcon from "@mui/icons-material/ErrorOutline";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";

const Error404Page = () => {
    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate("/"); // Điều hướng về trang chủ
    };

    const handleSearch = () => {
        // Điều hướng đến trang tìm kiếm
        navigate("/search");
    };

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100vh",
                backgroundColor: "#eef2f7",
                textAlign: "center",
                p: 3,
            }}
        >
            <ErrorIcon sx={{ fontSize: 150, color: "#ff5722", mb: 2 }} />
            <Typography
                variant="h1"
                sx={{
                    fontWeight: "bold",
                    mb: 1,
                    color: "#444",
                    fontSize: { xs: "3rem", sm: "4rem", md: "5rem" },
                }}
            >
                404
            </Typography>
            <Typography variant="h5" sx={{ mb: 2, color: "#777" }}>
                Chúng tôi không thể tìm thấy trang bạn đang tìm kiếm.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: "#999" }}>
                Trang này có thể đã bị xóa hoặc URL có thể không chính xác.
            </Typography>

            <Grid container spacing={2} justifyContent="center">
                <Grid item>
                    <Button
                        startIcon={<HomeIcon />}
                        variant="contained"
                        color="primary"
                        sx={{
                            px: 4,
                            py: 1.5,
                            borderRadius: "25px",
                            textTransform: "none",
                        }}
                        onClick={handleGoHome}
                    >
                        Quay về trang chủ
                    </Button>
                </Grid>
                <Grid item>

                </Grid>
            </Grid>

            <Box
                sx={{
                    mt: 5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    color: "#bbb",
                }}
            >
                <SentimentDissatisfiedIcon sx={{ fontSize: 50, mb: 1 }} />
                <Typography variant="body2">
                    Need help?{" "}
                    <Button
                        variant="text"
                        color="secondary"
                        sx={{ textTransform: "none" }}
                        onClick={() => window.open("https://www.facebook.com/", "_blank")}
                    >
                        Contact us
                    </Button>
                </Typography>

            </Box>
        </Box>
    );
};

export default Error404Page;
