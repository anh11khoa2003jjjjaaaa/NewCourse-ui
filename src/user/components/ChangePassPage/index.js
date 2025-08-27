import React, { useState } from "react";
import axios from "axios";
import { Box, TextField, Button, Grid, Paper, Typography } from "@mui/material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {jwtDecode} from "jwt-decode";

const ChangePassPage = () => {
  const [passwordData, setPasswordData] = useState({
    currenPassword: "",
    passWordNew: "",
    confirmPassWord: "",
  });

  const [errors, setErrors] = useState({});

  // Hàm lấy UserId từ JWT
  const getUserIdFromToken = () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) return null;
      const decoded = jwtDecode(token);
      return decoded.UserId || null;
    } catch (error) {
      console.error("Invalid token:", error);
      return null;
    }
  };

  // Hàm kiểm tra form
  const validateForm = () => {
    const { currenPassword, passWordNew, confirmPassWord } = passwordData;
    const newErrors = {};

    if (!currenPassword.trim()) {
      newErrors.currenPassword = "Mật khẩu cũ không được để trống.";
    }

    if (!passWordNew.trim()) {
      newErrors.passWordNew = "Mật khẩu mới không được để trống.";
    } else if (passWordNew.length < 6) {
      newErrors.passWordNew = "Mật khẩu mới phải ít nhất 6 ký tự.";
    }

    if (passWordNew !== confirmPassWord) {
      newErrors.confirmPassWord = "Mật khẩu xác nhận không khớp.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Xử lý thay đổi dữ liệu form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Gửi yêu cầu thay đổi mật khẩu
  const handleChangePassword = async () => {
    if (!validateForm()) return;

    const userId = getUserIdFromToken();
    if (!userId) {
      toast.error("Bạn chưa đăng nhập hoặc phiên đăng nhập đã hết hạn!");
      return;
    }

    try {
      await axios.put(
        `${process.env.REACT_APP_API_BASE_URL}/accounts/changePassword/${userId}`,
        passwordData
      );

      toast.success("Mật khẩu đã được cập nhật thành công!");
      setPasswordData({
        currenPassword: "",
        passWordNew: "",
        confirmPassWord: "",
      });
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Lỗi khi thay đổi mật khẩu!";
      toast.error(errorMessage);
      console.error("Change password error:", error);
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 600, m: "auto", mt: 5 }}>
      <Typography sx={{fontSize:'23px',textAlign:'center',paddingBottom:'30px'}}><strong>Đổi mật khẩu</strong></Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Mật khẩu cũ"
            type="password"
            name="currenPassword"
            value={passwordData.currenPassword}
            onChange={handleInputChange}
            error={!!errors.currenPassword}
            helperText={errors.currenPassword}
            sx={{ mb: 2 }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Mật khẩu mới"
            type="password"
            name="passWordNew"
            value={passwordData.passWordNew}
            onChange={handleInputChange}
            error={!!errors.passWordNew}
            helperText={errors.passWordNew}
            sx={{ mb: 2 }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Xác nhận mật khẩu mới"
            type="password"
            name="confirmPassWord"
            value={passwordData.confirmPassWord}
            onChange={handleInputChange}
            error={!!errors.confirmPassWord}
            helperText={errors.confirmPassWord}
            sx={{ mb: 2 }}
          />
        </Grid>
        <Grid item xs={12}>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            <Button
              onClick={handleChangePassword}
              variant="contained"
              color="primary"
            >
              Thay đổi mật khẩu
            </Button>
          </Box>
        </Grid>
      </Grid>
      <ToastContainer />
    </Paper>
  );
};

export default ChangePassPage;
