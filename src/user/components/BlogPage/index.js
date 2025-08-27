import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Container,
  Pagination,
  Avatar,
  CircularProgress,
} from '@mui/material';
import axios from 'axios';
import moment from 'moment'; // Thư viện để định dạng ngày
import { Link, useParams, useNavigate } from 'react-router-dom';
const BlogPage = () => {
  const [blogs, setBlogs] = useState([]); // Khởi tạo là mảng rỗng
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true); // Thêm trạng thái loading
  const [error, setError] = useState(null); // Thêm trạng thái lỗi
  const [images, setImages] = useState({});
  const [articles, setArticles] = useState([]); // Lưu trữ hình ảnh của từng bài viết
  const navigate = useNavigate(); 
  const { id } = useParams();
  // Hàm lấy hình ảnh của bài viết
  const fetchImages = async (articleId) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/image/getImagesByArticleId/${articleId}`
      );
      return response.data;
    } catch (error) {
      setError('Error fetching images');
      return [];
    }
  };

  const fetchArticle = async () => {
    try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/articles/getTopViewed?top=10`);
        setArticles(response.data);
    } catch {
        setError("Không thể tải bài viết.");
    }
};


const incrementViews = async (articleId) => {
  try {
    await axios.post(
      `${process.env.REACT_APP_API_BASE_URL}/articles/incrementViews/${articleId}`
    );
  } catch (error) {
    console.error('Error incrementing views:', error);
  }
};
const handleViewClick = async (articleId) => {
  // Gọi API để tăng lượt xem
  console.log(articles.id);
  await incrementViews(articleId);

  // Điều hướng đến trang chi tiết bài viết
  navigate(`/articles/${articleId}`);
};

  // useEffect(() => {
  //   const fetchBlogs = async () => {
  //     setLoading(true); // Bắt đầu tải dữ liệu
  //     setError(null); // Xóa lỗi cũ nếu có
    
  //     try {
  //       const response = await axios.get(
  //         `${process.env.REACT_APP_API_BASE_URL}/articles/getAll`,
  //         {
  //           params: {
  //             pageNumber: page,
  //             pageSize: 9,
  //           },
  //         }
  //       );

  //       // Kiểm tra dữ liệu API trả về
  //       if (response.data && response.data.articles) {
  //         setBlogs(response.data.articles || []); 
  //         fetchArticle();// Đảm bảo `articles` luôn là mảng
  //         setTotalPages(response.data.totalPages || 1);
  //       } else {
  //         setBlogs([]);
  //         setTotalPages(1);
  //       }
  //     } catch (err) {
  //       console.error('Error fetching blogs:', err);
  //       setError('Không thể tải dữ liệu. Vui lòng thử lại sau.');
  //       setBlogs([]);
  //     } finally {
  //       setLoading(false); // Dừng tải
  //     }
  //   };

    
  //   // Hàm để tải hình ảnh cho từng bài viết
  //   const loadImages = async () => {
  //     const articleImages = {};
  //     for (let blog of blogs) {
       
  //       const articleImagesData = await fetchImages(blog.id); // Lấy hình ảnh của bài viết
  //       articleImages[blog.id] = articleImagesData.map((image) => ({
  //         ...image,
  //         fullImageUrl: `${process.env.REACT_APP_API_BASE_URL}${image.url}`, // Tạo URL hoàn chỉnh
  //       }));
  //     }
  //     setImages(articleImages); 
  //   };
    
  //   if (blogs.length > 0) {
  //     loadImages(); // Tải hình ảnh khi blogs đã có dữ liệu
  //   }
  //     fetchBlogs(); // Nếu blogs chưa có, gọi hàm fetchBlogs
    
    
  // }, [page]); // Gọi lại khi page hoặc blogs thay đổi
  useEffect(() => {
    // Hàm tải danh sách bài viết theo trang
    const fetchBlogs = async () => {
      setLoading(true); // Bắt đầu tải dữ liệu
      setError(null); // Xóa lỗi cũ nếu có
  
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/articles/getAll`,
          {
            params: {
              pageNumber: page,
              pageSize: 9,
            },
          }
        );
  
        // Kiểm tra dữ liệu API trả về
        if (response.data && response.data.articles) {
          setBlogs(response.data.articles || []);
          setTotalPages(response.data.totalPages || 1);
        } else {
          setBlogs([]);
          setTotalPages(1);
        }
      } catch (err) {
        console.error('Error fetching blogs:', err);
        setError('Không thể tải dữ liệu. Vui lòng thử lại sau.');
        setBlogs([]);
      } finally {
        setLoading(false); // Dừng tải
      }
    };
  
    fetchBlogs(); // Gọi hàm tải bài viết mỗi khi `page` thay đổi
  }, [page]); // Chỉ phụ thuộc vào `page`
  
  // Tải hình ảnh liên quan sau khi danh sách bài viết được tải xong
  useEffect(() => {
    const loadImages = async () => {
      const articleImages = {};
      for (let blog of blogs) {
        const articleImagesData = await fetchImages(blog.id); // Lấy hình ảnh của bài viết
        articleImages[blog.id] = articleImagesData.map((image) => ({
          ...image,
          fullImageUrl: `${process.env.REACT_APP_API_BASE_URL}${image.url}`, // Tạo URL hoàn chỉnh
        }));
      }
      setImages(articleImages);
    };
  
    if (blogs.length > 0) {
      loadImages(); // Chỉ tải hình ảnh khi có bài viết
    }
  }, [blogs]); // Chỉ phụ thuộc vào `blogs`
  
  const handlePageChange = (event, value) => {
    setPage(value);
  };

  // Hiển thị trạng thái loading nếu đang tải dữ liệu
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </div>
    );
  }

  // Xử lý lỗi nếu có
  if (error) {
    return <div style={{ textAlign: 'center', color: 'red' }}>{error}</div>;
  }

  return (
    <Box sx={{ backgroundColor: '#f9f9f9', py: 4 }}>
      <Container maxWidth="lg">
        {/* Title */}
        <Typography
          variant="h4"
          sx={{ textAlign: 'center', fontWeight: 'bold', mb: 4 }}
        >
          Tin tức phổ biến
        </Typography>

        {/* Xử lý trạng thái tải và lỗi */}
        {blogs.length > 0 ? (
          <Grid container spacing={4}>
            {/* Blog List */}
            {blogs.map((blog) => (
              <Grid item xs={12} sm={6} md={4} key={blog.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <CardMedia
                    component="img"
                    height="140"
                    image={
                      images[blog.id] && images[blog.id].length > 0
                        ? images[blog.id][0].fullImageUrl // Lấy URL hình ảnh
                        : 'https://via.placeholder.com/300' // Nếu không có ảnh, sử dụng ảnh thay thế
                    }
                    alt={blog.title || 'Hình ảnh bài viết'}
                  />
                  <CardContent>
                    {/* Title */}
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 'bold', mb: 1 }}
                    >
                      {blog.title || 'Tiêu đề không có'}
                    </Typography>

                    {/* Metadata */}
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Avatar
                        src={blog.user?.avatar}
                        alt={blog.user?.name || 'Tác giả'}
                        sx={{ width: 24, height: 24, mr: 1 }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {blog.user?.name || 'Tác giả ẩn danh'} -{' '}
                        {moment(blog.publishedAt).format('DD/MM/YYYY')}
                      </Typography>
                    </Box>

                    {/* Views */}
                    <Typography variant="caption" color="text.secondary">
                      {blog.views || 0} lượt xem
                    </Typography>

                    {/* Content Preview */}
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      {blog.content && blog.content.length > 100
                        ? `${blog.content.slice(0, 100)}...`
                        : blog.content || 'Nội dung không có'}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ mt: 'auto' }}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleViewClick(blog.id)} // Gọi hàm tăng lượt xem và chuyển hướng
                  >
                    Xem thêm
                  </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography
            variant="h6"
            sx={{ textAlign: 'center', width: '100%', my: 4 }}
          >
            Không có bài viết nào.
          </Typography>
        )}

        {/* Pagination */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      </Container>
    </Box>
  );
};

export default BlogPage;
