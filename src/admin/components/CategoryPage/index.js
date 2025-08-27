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

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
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
  });
  const [errors, setErrors] = useState({
    name: "",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/categories/getAll`,
          {
            params: {
              pageNumber: page + 1,
              pageSize: rowsPerPage,
            },
          }
        );
        
        setCategories(response.data.items);
        setTotalCount(response.data.totalCount);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
  
    fetchCategories();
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
    });
    setErrors({
      name: "",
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

  // Load category details for editing
  const handleEdit = async (categoryId) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/categories/getById/${categoryId}`
      );
      const category = response.data;
      setIsEditing(true);
      setEditingId(category.id);
      setFormData({
        name: category.name || "",
      });
      handleModalOpen();
    } catch (error) {
      console.error("Error fetching category details:", error);
      toast.error("Không thể tải dữ liệu danh mục.");
    }
  };

  const handleDeleteOpen = (categoryId) => {
    setDeletingId(categoryId);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteClose = () => {
    setIsDeleteModalOpen(false);
    setDeletingId(null);
  };

  const handleDeleteConfirm = async () => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_BASE_URL}/categories/delete/${deletingId}`
      );
      toast.success("Xóa danh mục thành công!");

      const categoriesResponse = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/categories/getAll`,
        {
          params: {
            pageNumber: page + 1,
            pageSize: rowsPerPage,
          },
        }
      );
      if (Array.isArray(categoriesResponse.data.items)) {
        setCategories(categoriesResponse.data.items);
      }
      setTotalCount(categoriesResponse.data.totalCount);
      handleDeleteClose();
    } catch (error) {
      handleDeleteClose();
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) {
      newErrors.name = "Tên danh mục không được để trống";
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
      };

      if (isEditing) {
        await axios.put(
          `${process.env.REACT_APP_API_BASE_URL}/categories/update/${editingId}`,
          formDataToSend
        );
        toast.success("Cập nhật danh mục thành công!");
      } else {
        await axios.post(
          `${process.env.REACT_APP_API_BASE_URL}/categories/create`,
          formDataToSend
        );
        toast.success("Thêm danh mục thành công!");
      }

      const categoriesResponse = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/categories/getAll`,
        {
          params: {
            pageNumber: page + 1,
            pageSize: rowsPerPage,
          },
        }
      );
      if (Array.isArray(categoriesResponse.data.items)) {
        setCategories(categoriesResponse.data.items);
      }
      setTotalCount(categoriesResponse.data.totalCount);
      handleModalClose();
    } catch (error) {
      console.error("Lỗi khi thêm/sửa danh mục:", error);
      toast.error("Lỗi khi lưu thông tin danh mục.");
    }
  };

  const filteredCategories = Array.isArray(categories)
  ? categories.filter((category) =>
      category.name.toLowerCase().includes(search.toLowerCase())
    )
  : [];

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
          Thêm danh mục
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
                <strong>Tên danh mục</strong>
              </TableCell>
              <TableCell>
                <strong>Hành động</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(filteredCategories) && filteredCategories.length > 0 ? (
                filteredCategories.map((category) => (
                <TableRow key={category.id}>
                    <TableCell>{category.name}</TableCell>
                    <TableCell>
                    <Box
                        sx={{
                        display: "flex",
                        justifyContent: "flex-start",
                        gap: 1,
                        }}
                    >
                        <IconButton color="primary" onClick={() => handleEdit(category.id)}>
                        <Edit />
                        </IconButton>
                        <IconButton
                        color="secondary"
                        onClick={() => handleDeleteOpen(category.id)}
                        >
                        <Delete />
                        </IconButton>
                    </Box>
                    </TableCell>
                </TableRow>
                ))
            ) : (
                <TableRow>
                <TableCell colSpan={2} align="center">
                    Không có danh mục nào.
                </TableCell>
                </TableRow>
            )}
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
        <DialogTitle>{isEditing ? "Chỉnh sửa danh mục" : "Thêm danh mục"}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Tên danh mục"
                value={formData.name}
                onChange={(e) => handleFormChange("name", e.target.value)}
                error={!!errors.name}
                helperText={errors.name}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleModalClose}>Hủy</Button>
          <Button variant="contained" color="primary" onClick={handleFormSubmit}>
            {isEditing ? "Cập nhật" : "Thêm"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={isDeleteModalOpen} onClose={handleDeleteClose}>
        <DialogTitle>Xóa danh mục</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Bạn có chắc chắn muốn xóa danh mục này không?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose}>Hủy</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDeleteConfirm}
          >
            Xóa
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </Container>
  );
};

export default CategoryPage;
