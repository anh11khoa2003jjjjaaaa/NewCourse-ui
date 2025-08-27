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
  Select,
  MenuItem,
} from "@mui/material";
import { Edit, Delete, Add, CloudUpload, CameraAlt, Close } from "@mui/icons-material";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { jwtDecode } from "jwt-decode";

const ArticlesPage = () => {
  const [articles, setArticles] = useState([]);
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
    title: "",
    content: "",
    category: "",
    images: [],
  });
  const [errors, setErrors] = useState({
    title: "",
    content: "",
    category: "",
    images: "",
  });

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/articles/getAll`,
          {
            params: {
              pageNumber: page + 1,
              pageSize: rowsPerPage,
            },
          }
        );
        setArticles(response.data.articles);
        setTotalCount(response.data.totalCount);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };

    fetchArticles();
  }, [page, rowsPerPage]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/categories/getAll`
        );
        setCategories(response.data.items);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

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
      title: "",
      content: "",
      category: "",
      images: [],
    });
    setErrors({
      title: "",
      content: "",
      category: "",
      images: "",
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

  const handleEdit = async (articleId) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/articles/getById/${articleId}`
      );
      const article = response.data;
      setIsEditing(true);
      setEditingId(article.id);
      setFormData({
        title: article.title || "",
        content: article.content || "",
        category: article.categoryId || "",
        images: article.images.map((img) => ({ file: null, preview: img })),
      });
      handleModalOpen();
    } catch (error) {
      console.error("Error fetching article details:", error);
      toast.error("Không thể tải dữ liệu bài viết.");
    }
  };

  const handleDeleteOpen = (articleId) => {
    setDeletingId(articleId);
    setIsDeleteModalOpen(true);
  };
  
  const handleDeleteClose = () => {
    setIsDeleteModalOpen(false);
    setDeletingId(null);
  };

  const handleDeleteConfirm = async () => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_BASE_URL}/articles/delete/${deletingId}`
      );
      toast.success("Xóa bài viết thành công!");
  
      const articlesResponse = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/articles/getAll`,
        {
          params: {
            pageNumber: page + 1,
            pageSize: rowsPerPage,
          },
        }
      );
      setArticles(articlesResponse.data.articles);
      handleDeleteClose();
    } catch (error) {
      console.error("Error deleting article:", error);
      toast.error("Lỗi khi xóa bài viết.");
      handleDeleteClose();
    }
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    
    if (formData.images.length + files.length > 3) {
      toast.error("Bạn chỉ có thể chọn tối đa 3 ảnh.");
      return;
    }
  
    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
  
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...newImages],
    }));
  
    if (formData.images.length > 0) {
      setErrors((prev) => ({
        ...prev,
        images: "",
      }));
    }
  };

  const handleRemoveImage = (index) => {
    const imageToRemove = formData.images[index];
  
    if (imageToRemove.preview) {
      setFormData((prev) => ({
        ...prev,
        imageIdsToDelete: [
          ...(prev.imageIdsToDelete || []),
          imageToRemove.preview,
        ],
        images: prev.images.filter((_, i) => i !== index),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index),
      }));
    }
  };  

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title) {
      newErrors.title = "Tiêu đề không được để trống";
    }
    if (!formData.content) {
      newErrors.content = "Nội dung không được để trống";
    }
    if (!formData.category) {
      newErrors.category = "Danh mục không được để trống";
    }
    if (formData.images.length === 0) {
      newErrors.images = "Cần chọn ít nhất 1 ảnh";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        toast.error("Token không hợp lệ hoặc hết hạn.");
        return;
      }

      const decodedToken = jwtDecode(token);
      const accountId = decodedToken.UserId;

      const accountResponse = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/accounts/getById/` + accountId
      );

      console.log(accountResponse)

      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("content", formData.content);
      formDataToSend.append("categoryId", formData.category);
      formDataToSend.append("userId", accountResponse.data.userId);
      formData.images.forEach((image) => {
        if (image.file) {
          formDataToSend.append("newImages", image.file);
        }
      });

      if (formData.imageIdsToDelete && formData.imageIdsToDelete.length > 0) {
        formData.imageIdsToDelete.forEach((url) => {
          formDataToSend.append("imageIdsToDelete[]", url);
        });
      }

      if (isEditing) {
        formDataToSend.append("id", editingId);
        const response = await axios.put(
          `${process.env.REACT_APP_API_BASE_URL}/articles/update/${editingId}`,
          formDataToSend,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        toast.success("Cập nhật bài viết thành công!");
      } else {
        const response = await axios.post(
          `${process.env.REACT_APP_API_BASE_URL}/articles/create`,
          formDataToSend,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        toast.success("Thêm bài viết thành công!");
      }
      const articlesResponse = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/articles/getAll`,
        {
          params: {
            pageNumber: page + 1,
            pageSize: rowsPerPage,
          },
        }
      );
      setArticles(articlesResponse.data.articles);
      handleModalClose();
    } catch (error) {
      console.error("Error updating article:", error.response?.data);
      console.error("Error adding article:", error);
      toast.error("Lưu dữ liệu bài viết thất bại.");
    }
  };

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase())
  );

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
          Thêm bài viết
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
                <strong>Tiêu đề</strong>
              </TableCell>
              <TableCell>
                <strong>Nội dung</strong>
              </TableCell>
              <TableCell>
                <strong>Tác giả</strong>
              </TableCell>
              <TableCell>
                <strong>Danh mục</strong>
              </TableCell>
              <TableCell>
                <strong>Ngày xuất bản</strong>
              </TableCell>
              <TableCell>
                <strong>Hành động</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredArticles.map((article) => (
              <TableRow key={article.id}>
                <TableCell>{article.title}</TableCell>
                <TableCell>{article.content.slice(0, 100)}...</TableCell>
                <TableCell>{article.user?.name}</TableCell>
                <TableCell>{article.category?.name}</TableCell>
                <TableCell>{article.publishedAt}</TableCell>
                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      gap: 1,
                    }}
                  >
                    <IconButton color="primary" onClick={() => handleEdit(article.id)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="secondary" onClick={() => handleDeleteOpen(article.id)}>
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
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={totalCount}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
        labelRowsPerPage="Số dòng mỗi trang"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} của ${count}`
        }
      />

      <Dialog open={isModalOpen} onClose={handleModalClose} maxWidth="md">
        <DialogTitle>
          {isEditing ? "Chỉnh sửa bài viết" : "Thêm bài viết"}
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                label="Tiêu đề"
                fullWidth
                variant="outlined"
                value={formData.title}
                onChange={(e) => handleFormChange("title", e.target.value)}
                error={!!errors.title}
                helperText={errors.title}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Select
                value={formData.category}
                onChange={(e) => handleFormChange("category", e.target.value)}
                fullWidth
                displayEmpty
                error={!!errors.category}
              >
                  <MenuItem value="" disabled>
                    Chọn danh mục
                  </MenuItem>
                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
              {errors.category && <Typography color="error">{errors.category}</Typography>}
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Nội dung"
                fullWidth
                variant="outlined"
                multiline
                rows={4}
                value={formData.content}
                onChange={(e) => handleFormChange("content", e.target.value)}
                error={!!errors.content}
                helperText={errors.content}
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<CameraAlt />}
                  component="label"
                  disabled={formData.images.length >= 3}
                >
                  Chọn ảnh
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                  />
                </Button>
                <Typography variant="body2">
                  Đã chọn: {formData.images.length}/3 ảnh
                </Typography>
              </Box>
              {formData.images.length > 0 && (
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  {formData.images.map((image, index) => (
                    <Box key={index} sx={{ position: "relative" }}>
                      <img
                        src={
                          image.file
                            ? URL.createObjectURL(image.file)
                            : `${process.env.REACT_APP_API_BASE_URL + image.preview}`
                        }
                        alt={`uploaded-${index}`}
                        style={{ width: 100, height: 100, borderRadius: 4 }}
                      />
                      <IconButton
                        sx={{
                          position: "absolute",
                          top: 0,
                          right: 0,
                          color: "red",
                        }}
                        size="small"
                        onClick={() => handleRemoveImage(index)}
                      >
                        <Close />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
              {errors.images && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {errors.images}
                </Typography>
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleModalClose} color="secondary">
            Hủy
          </Button>
          <Button onClick={handleFormSubmit} variant="outlined"
            sx={{
              borderColor: 'primary.main',
              backgroundColor: 'primary.main',
              color: 'white',
              '&:hover': {
                  borderColor: 'primary.dark',
                  backgroundColor: 'primary.dark',
                  color: 'white',
              }
            }}
          >
            {isEditing ? "Cập nhật" : "Thêm"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={isDeleteModalOpen} onClose={handleDeleteClose}>
        <DialogTitle>Xác nhận xóa</DialogTitle>
        <DialogContent>
          <Typography>Bạn có chắc chắn muốn xóa bài viết này không?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose} color="secondary">
            Hủy
          </Button>
          <Button onClick={handleDeleteConfirm} color="primary"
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
            Có
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </Container>
  );
};

export default ArticlesPage;