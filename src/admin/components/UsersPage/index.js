import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TablePagination,
  TextField,
  Container,
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Grid,
} from "@mui/material";
import { Edit, Delete, Add } from "@mui/icons-material";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalCount, setTotalCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    birthday: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    birthday: "",
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/users/getAll`,
          {
            params: {
              pageNumber: page + 1,
              pageSize: rowsPerPage,
            },
          }
        );
        setUsers(response.data.users);
        setTotalCount(response.data.totalCount);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, [page, rowsPerPage]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      birthday: "",
    });
    setErrors({
      name: "",
      email: "",
      phone: "",
      birthday: "",
    });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  // Load user details for editing
  const handleEdit = async (userId) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/users/getById/${userId}`
      );
      const user = response.data;
      setIsEditing(true);
      setEditingId(user.id);
      
      // Format the birthday to yyyy-mm-dd
      const formattedBirthday = user.birthday
        ? new Date(user.birthday).toISOString().split('T')[0]  // Ensure it is in yyyy-mm-dd format
        : "";
      
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        birthday: formattedBirthday,  // Set the formatted birthday
      });
      handleModalOpen();
    } catch (error) {
      console.error("Error fetching user details:", error);
      toast.error("Không thể tải dữ liệu người dùng.");
    }
  };

  const handleDeleteOpen = (userId) => {
    setDeletingId(userId);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteClose = () => {
    setIsDeleteModalOpen(false);
    setDeletingId(null);
  };

  const handleDeleteConfirm = async () => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_BASE_URL}/users/delete/${deletingId}`
      );
      toast.success("Xóa người dùng thành công!");

      const usersResponse = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/users/getAll`,
        {
          params: {
            pageNumber: page + 1,
            pageSize: rowsPerPage,
          },
        }
      );
      setUsers(usersResponse.data.users);
      handleDeleteClose();
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Lỗi khi xóa người dùng.");
      handleDeleteClose();
    }
  };

  const validateForm = () => {
    const newErrors = {};
  
    const nameRegex = /^[a-zA-Z\u00C0-\u1EF9\s]+$/;
    if (!formData.name) {
      newErrors.name = "Họ tên không được để trống";
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = "Họ tên chỉ được chứa ký tự chữ cái và khoảng trắng";
    }
  
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!formData.email) {
        newErrors.email = "Email không được để trống";
    } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Email không hợp lệ";
    } else {
        const isEmailExists = users.some(user =>
        user.email === formData.email && user.id !== editingId
        );
        if (isEmailExists) {
        newErrors.email = "Email này đã được sử dụng";
        }
    }
  
    const phoneRegex = /^[0-9]{10,12}$/;
    if (!formData.phone) {
      newErrors.phone = "Số điện thoại không được để trống";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Số điện thoại phải là từ 10 đến 12 chữ số";
    }
  
    if (!formData.birthday) {
      newErrors.birthday = "Ngày sinh không được để trống";
    } else {
      const birthday = new Date(formData.birthday);
      const today = new Date();
      const age = today.getFullYear() - birthday.getFullYear();
      const m = today.getMonth() - birthday.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthday.getDate())) {
        age--;
      }
      if (age < 18) {
        newErrors.birthday = "Bạn phải đủ 18 tuổi";
      }
    }
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };  

  const handleFormSubmit = async () => {
    if (!validateForm()) {
      return;
    }
  
    try {
      const formDataToSend = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        birthday: formData.birthday,
      };
  
      // Kiểm tra xem có đang chỉnh sửa người dùng hay không
      if (isEditing) {
        await axios.put(
          `${process.env.REACT_APP_API_BASE_URL}/users/update/${editingId}`,
          formDataToSend, // Dữ liệu gửi dưới dạng JSON
          {
            headers: {
              'Content-Type': 'application/json', // Đảm bảo rằng loại nội dung là application/json
            }
          }
        );
        toast.success("Cập nhật người dùng thành công!");
      } else {
        await axios.post(
          `${process.env.REACT_APP_API_BASE_URL}/users/create`,
          formDataToSend, // Dữ liệu gửi dưới dạng JSON
          {
            headers: {
              'Content-Type': 'application/json', // Đảm bảo rằng loại nội dung là application/json
            }
          }
        );
        toast.success("Thêm người dùng thành công!");
      }
  
      // Sau khi gửi thành công, tải lại danh sách người dùng
      const usersResponse = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/users/getAll`,
        {
          params: {
            pageNumber: page + 1,
            pageSize: rowsPerPage,
          },
        }
      );
      setUsers(usersResponse.data.users);
      handleModalClose();
    } catch (error) {
      console.error("Lỗi khi thêm/sửa người dùng:", error);
      toast.error("Lỗi khi lưu thông tin người dùng.");
    }
  };
    

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    const dateObj = new Date(date);
    const day = String(dateObj.getDate()).padStart(2, "0");
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const year = dateObj.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <Container>
      <Box
        sx={{
          mt: 2,
          mb: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TextField
          label="Tìm kiếm"
          variant="outlined"
          value={search}
          onChange={handleSearchChange}
          sx={{ width: "50%", marginRight: 2 }}
        />
        <Button
          variant="contained"
          color="success"
          startIcon={<Add />}
          onClick={handleModalOpen}
        >
          Thêm người dùng
        </Button>
      </Box>

      <TableContainer
        component={Paper}
        sx={{ mb: 3, borderRadius: 2, boxShadow: 3 }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Họ tên</strong>
              </TableCell>
              <TableCell>
                <strong>Email</strong>
              </TableCell>
              <TableCell>
                <strong>Số điện thoại</strong>
              </TableCell>
              <TableCell>
                <strong>Ngày sinh</strong>
              </TableCell>
              <TableCell>
                <strong>Hành động</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>{formatDate(user.birthday)}</TableCell>
                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      gap: 1,
                    }}
                  >
                    <IconButton color="primary" onClick={() => handleEdit(user.id)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="secondary" onClick={() => handleDeleteOpen(user.id)}>
                      <Delete />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={totalCount}
        page={page}
        onPageChange={handlePageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Số dòng mỗi trang"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} của ${count}`
        }
      />

        <Dialog open={isModalOpen} onClose={handleModalClose}>
            <DialogTitle>{isEditing ? "Chỉnh sửa người dùng" : "Thêm người dùng"}</DialogTitle>
            <DialogContent dividers>
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="Họ tên"
                            value={formData.name}
                            onChange={(e) => handleFormChange("name", e.target.value)}
                            error={!!errors.name}
                            helperText={errors.name}
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="Email"
                            value={formData.email}
                            onChange={(e) => handleFormChange("email", e.target.value)}
                            error={!!errors.email}
                            helperText={errors.email}
                        />
                    </Grid>

                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="Số điện thoại"
                            value={formData.phone}
                            onChange={(e) => handleFormChange("phone", e.target.value)}
                            error={!!errors.phone}
                            helperText={errors.phone}
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="Ngày sinh"
                            type="date"
                            value={formData.birthday}
                            onChange={(e) => handleFormChange("birthday", e.target.value)}
                            InputLabelProps={{
                                shrink: true,
                            }}
                            error={!!errors.birthday}
                            helperText={errors.birthday}
                        />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleModalClose}>Hủy</Button>
                <Button variant="outlined" onClick={handleFormSubmit}
                    sx={{
                        borderColor: 'primary.main',
                        backgroundColor: 'primary.main',
                        color: 'white',
                    }}
                >
                    {isEditing ? "Cập nhật" : "Thêm"}
                </Button>
            </DialogActions>
        </Dialog>


      <Dialog open={isDeleteModalOpen} onClose={handleDeleteClose}>
        <DialogTitle>Xóa người dùng</DialogTitle>
        <DialogContent>
          <Typography>Bạn có chắc muốn xóa người dùng này?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose}>Hủy</Button>
          <Button onClick={handleDeleteConfirm} color="error"
            sx={{
                borderColor: 'error.main',
                backgroundColor: 'error.main',
                color: 'white',
                '&:hover': {
                    borderColor: 'error.dark',
                    backgroundColor: 'error.dark',
                    color: 'white',
                }
              }}
          >
            Xóa
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </Container>
  );
};

export default UsersPage;