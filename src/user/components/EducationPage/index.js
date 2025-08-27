// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { Grid, Card, CardContent, Typography, Button, CircularProgress } from '@mui/material';
// import { Link, useParams } from 'react-router-dom';

// const EducationPage = () => {
//     const {EDUCATION_CATEGORY_ID} = useParams(); // Thay ID danh mục Giáo dục tại đây
//     const [articles, setArticles] = useState([]); // Lưu danh sách bài viết
//     const [loading, setLoading] = useState(true); // Trạng thái loading
//     const [error, setError] = useState(null); // Trạng thái lỗi
//     const [images, setImages] = useState({}); // Lưu hình ảnh theo bài viết

//     // Hàm gọi API để lấy hình ảnh của bài viết
//     const fetchImages = async (articleId) => {
//         try {
//             const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/image/getImagesByArticleId/${articleId}`);
//             return response.data;
//         } catch (error) {
//             setError('Không thể tải hình ảnh');
//             return [];
//         }
//     };

//     // Hàm fetchArticles: Lấy danh sách bài viết thuộc danh mục Giáo dục
//     useEffect(() => {
//         const fetchArticles = async () => {
//             setLoading(true);
//             try {
//                 const response = await axios.get(
//                     `${process.env.REACT_APP_API_BASE_URL}/articles/getArticleByCategoryID/${EDUCATION_CATEGORY_ID}`
//                 );
//                 const fetchedArticles = response.data;

//                 // Fetch hình ảnh cho từng bài viết
//                 const articleImages = {};
//                 for (let article of fetchedArticles) {
//                     const articleImagesData = await fetchImages(article.id);
//                     articleImages[article.id] = articleImagesData.map((image) => ({
//                         ...image,
//                         fullImageUrl: `${process.env.REACT_APP_API_BASE_URL}${image.url}`, // Tạo URL đầy đủ cho hình ảnh
//                     }));
//                 }

//                 setArticles(fetchedArticles);
//                 setImages(articleImages);
//                 setLoading(false);
//             } catch (error) {
//                 setError('Không thể tải bài viết');
//                 setLoading(false);
//             }
//         };

//         fetchArticles(); // Gọi hàm fetchArticles khi component render lần đầu
//     }, []); // Chỉ chạy một lần khi load trang

//     // Hàm render nội dung ngắn (khoảng 100 từ)
//     const getExcerpt = (content) => {
//         const words = content.split(' ');
//         return words.slice(0, 100).join(' ') + (words.length > 100 ? '...' : ''); // Trả về khoảng 100 từ
//     };

//     if (loading) {
//         return (
//             <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
//                 <CircularProgress />
//             </div>
//         );
//     }

//     if (error) {
//         return <div style={{ textAlign: 'center', color: 'red' }}>{error}</div>;
//     }

//     return (
//         <div style={{ padding: '20px' }}>
//             <Grid sx={{ maxWidth: '100%', width: '70%', justifyContent: 'center', margin: '0 auto' }}>
//                 {articles.length === 0 ? (
//                     <Typography
//                         variant="h6"
//                         color="text.secondary"
//                         style={{ width: '100%', textAlign: 'center', fontSize: '1.5rem' }}
//                     >
//                         Không có bài viết nào trong danh mục Giáo dục.
//                     </Typography>
//                 ) : (
//                     articles.map((article) => (
//                         <Grid
//                             item
//                             sx={{
//                                 display: 'flex',
//                                 justifyContent: 'center',
//                                 margin: '0 auto',
//                                 marginBottom: '50px',
//                             }}
//                             xs={12}
//                             sm={6}
//                             md={4}
//                             key={article.id}
//                         >
//                             <Card
//                                 sx={{
//                                     display: 'flex',
//                                     flexDirection: 'row',
//                                     width: '800px',
//                                     height: '400px',
//                                     padding: '10px',
//                                 }}
//                             >
//                                 {/* Phần hình ảnh */}
//                                 {images[article.id] && images[article.id][0] && (
//                                     <img
//                                         src={images[article.id][0].fullImageUrl}
//                                         alt="Article Image"
//                                         style={{
//                                             width: '40%',
//                                             height: '47vh',
//                                             marginRight: '10px',
//                                             borderRadius: '5px',
//                                         }}
//                                     />
//                                 )}

//                                 {/* Phần tiêu đề và nội dung */}
//                                 <CardContent sx={{ flex: 1 }}>
//                                     <Typography
//                                         sx={{
//                                             fontWeight: 'bold',
//                                             fontSize: '1.4rem',
//                                             marginBottom: '10px',
//                                             textAlign: 'left',
//                                         }}
//                                         variant="h6"
//                                     >
//                                         {article.title}
//                                     </Typography>

//                                     {/* Nội dung ngắn */}
//                                     <Typography
//                                         variant="body2"
//                                         color="text.secondary"
//                                         style={{ marginTop: '10px', fontSize: '1rem' }}
//                                     >
//                                         {getExcerpt(article.content)}
//                                     </Typography>

//                                     {/* Nút "Xem thêm" */}
//                                     <Button
//                                         variant="contained"
//                                         color="primary"
//                                         component={Link}
//                                         to={`/articles/${article.id}`}
//                                         style={{ marginTop: '10px' }}
//                                     >
//                                         Xem thêm
//                                     </Button>
//                                 </CardContent>
//                             </Card>
//                         </Grid>
//                     ))
//                 )}
//             </Grid>
//         </div>
//     );
// };

// export default EducationPage;
