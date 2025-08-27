
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Avatar,
  Typography,
  TextField,
  Grid,
  IconButton,
  Paper,
  Button,
} from "@mui/material";
import { jwtDecode } from "jwt-decode";
import { FaCamera, FaPen } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import { useUser } from "~/user/components/Context/UserContext";

const ProfilePage = () => {
  // const { user, updateUser } = useUser();
  const [editing, setEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: "",
    birthday: "",
    email: "",
    phone: "",
    createAt: "",
    avatar: "",
  });
  const [userId, setUserId] = useState(null);
  const [errors, setErrors] = useState({
    name: "",
    birthday: "",
    email: "",
    phone: "",
  });

  // Fetch user data from API when component is mounted
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      toast.error("Bạn chưa đăng nhập!");
      return;
    }

    try {
      const decodedToken = jwtDecode(token);
      const userIdFromToken = decodedToken.UserId;

      if (!userIdFromToken) {
        toast.error("Xác thực người dùng thất bại!");
        return;
      }

      axios
        .get(`${process.env.REACT_APP_API_BASE_URL}/accounts/getById/${userIdFromToken}`)
        .then((accountResponse) => {
          const accountData = accountResponse.data;
          setUserId(accountData.userId);
          if (accountData) {
            axios
              .get(`${process.env.REACT_APP_API_BASE_URL}/users/getById/${accountData.userId}`)
              .then((userResponse) => {
                setUserData(userResponse.data);
              })
              .catch((error) => {
                toast.error("Không thể tải dữ liệu người dùng.");
                console.error(error);
              });
          } else {
            toast.error("Tài khoản không hợp lệ hoặc đã hết hạn.");
          }
        })
        .catch((error) => {
          toast.error("Lỗi khi tải dữ liệu tài khoản.");
          console.error(error);
        });
    } catch (error) {
      toast.error("Lỗi khi giải mã token!");
      console.error(error);
    }
  }, []);

  const validateForm = () => {
    const { name, email, phone, birthday } = userData;
    const newErrors = {
      name: "",
      birthday: "",
      email: "",
      phone: "",
    };

    const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10,12}$/;

    // Kiểm tra họ tên
    if (!name.trim()) {
      newErrors.name = "Họ tên không được để trống.";
    } else if (!nameRegex.test(name)) {
      newErrors.name = "Họ tên chỉ chứa chữ cái và khoảng trắng.";
    }

    // Kiểm tra email
    if (!email.trim()) {
      newErrors.email = "Email không được để trống.";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Email không hợp lệ. Ví dụ đúng: example@domain.com.";
    }

    // Kiểm tra số điện thoại
    if (!phone.trim()) {
      newErrors.phone = "Số điện thoại không được để trống.";
    } else if (!phoneRegex.test(phone)) {
      newErrors.phone = "Số điện thoại phải từ 10 đến 12 chữ số và chỉ chứa số.";
    }

    // Kiểm tra ngày sinh
    if (!birthday.trim()) {
      newErrors.birthday = "Ngày sinh không được để trống.";
    } else {
      const birthDate = new Date(birthday);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const isUnder18 =
        age < 18 || (age === 18 && (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())));

      if (isUnder18) {
        newErrors.birthday = "Ngày sinh không hợp lệ. Người dùng phải đủ 18 tuổi.";
      }
    }

    // Cập nhật trạng thái lỗi
    setErrors(newErrors);

    // Nếu có lỗi, trả về false
    return Object.values(newErrors).every((error) => error === "");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveChanges = () => {
    if (!validateForm()) return; // Nếu có lỗi, không lưu

    axios
      .put(`${process.env.REACT_APP_API_BASE_URL}/users/update/${userId}`, userData)
      .then(() => {
        toast.success("Cập nhật thông tin thành công!");
       
        // updateUser(userData);
        setEditing(false);
      })
      .catch((error) => {
        toast.error("Lỗi khi cập nhật thông tin!");
        console.error(error);
      });
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 800, m: "auto", mt: 5 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4} sx={{ textAlign: "center" }}>
          <Box>
            <Avatar
              sx={{
                width: 100,
                height: 100,
                m: "auto",
                position: "relative",
                bgcolor: userData.avatar ? "transparent" : "primary.main",
              }}
              src={userData.avatar || undefined}
            >
              {!userData.avatar && (
                <Typography variant="h4" color="white">
                  {userData.name ? userData.name.charAt(0).toUpperCase() : "U"}
                </Typography>
              )}
              <IconButton
                sx={{ position: "absolute", bottom: 0, right: 0, bgcolor: "white" }}
                size="small"
              >
                <FaCamera />
              </IconButton>
            </Avatar>

            {editing ? (
              <TextField
                fullWidth
                variant="standard"
                name="name"
                value={userData.name}
                onChange={handleInputChange}
                sx={{ maxWidth: 200, mx: "auto", mt: 2 }}
                error={!!errors.name}
                helperText={errors.name}
              />
            ) : (
              <Typography variant="h5" sx={{ mt: 2 }}>
                <strong>{userData.name}</strong>
              </Typography>
            )}

            <IconButton onClick={() => setEditing(!editing)} size="small" sx={{ mt: 1 }}>
              <FaPen />
            </IconButton>
          </Box>
        </Grid>

        <Grid item xs={12} md={8}>
          <Box>
            <Grid container spacing={2}>
              {["phone", "email", "birthday"].map((field, index) => (
                <Grid item xs={12} key={index}>
                  {field === "birthday" && editing ? (
                    <TextField
                      fullWidth
                      type="date"
                      label="Ngày sinh"
                      name="birthday"
                      value={userData.birthday.split("T")[0]} // Hiển thị ngày theo định dạng yyyy-MM-dd
                      onChange={handleInputChange}
                      InputLabelProps={{ shrink: true }}
                      error={!!errors.birthday}
                      helperText={errors.birthday}
                    />
                  ) : (
                    <TextField
                      fullWidth
                      label={
                        field === "phone"
                          ? "Số điện thoại"
                          : field === "email"
                          ? "Email"
                          : "Ngày sinh"
                      }
                      name={field}
                      value={field === "birthday" ? (editing ? userData.birthday.split("T")[0] : new Date(userData.birthday).toLocaleDateString("vi-VN")) : userData[field]}
                      onChange={handleInputChange}
                     
                      error={!!errors[field]}
                      helperText={errors[field]}
                    />
                  )}
                </Grid>
              ))}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Ngày tham gia"
                  value={userData.createAt ? new Date(userData.createAt).toLocaleDateString("vi-VN") : "Chưa có thông tin"}
                  disabled
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
                  {editing && (
                    <Button onClick={handleSaveChanges} variant="contained">
                      Lưu thay đổi
                    </Button>
                  )}
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>

      <ToastContainer />
    </Paper>
  );
};

export default ProfilePage;
