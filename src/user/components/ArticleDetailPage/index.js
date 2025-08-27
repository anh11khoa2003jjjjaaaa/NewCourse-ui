
    import React, { useEffect, useState } from 'react';
    import axios from 'axios';
    import { useNavigate, useParams } from 'react-router-dom';
    import { CircularProgress, Typography, Card, CardContent, TextField, Button, List, ListItem, ListItemText, Divider } from '@mui/material';
    import {jwtDecode} from 'jwt-decode';
    import CommentSection from "~/user/components/CommentPage/index";
    import ArticleRelatedPage from '../ArticleRelatedPage';
    // Hàm render nội dung bài viết kèm hình ảnh
    const renderContentWithImages = (content, images) => {
        const paragraphs = content.split('\n');
        const firstPartEnd = Math.floor(paragraphs.length / 3);
        const middlePartEnd = Math.floor((paragraphs.length * 2) / 3);
    
        const firstParagraph = paragraphs.slice(0, firstPartEnd).join(' ');
        const middleParagraph = paragraphs.slice(firstPartEnd, middlePartEnd).join(' ');
        const lastParagraph = paragraphs.slice(middlePartEnd).join(' ');
    
        return (
            <>
                <Typography variant="body1" style={{ marginBottom: '20px', lineHeight: 1.6 }}>
                    {firstParagraph}
                </Typography>
                {images[0] && (
                    <img
                        src={images[0].fullImageUrl}
                        alt="Content Image 1"
                        style={{
                            width: '100%',
                            height: 'auto',
                            borderRadius: '10px',
                            marginBottom: '20px',
                        }}
                    />
                )}
                <Typography variant="body1" style={{ marginBottom: '20px', lineHeight: 1.6 }}>
                    {middleParagraph}
                </Typography>
                {images.length === 3 && (
                    <img
                        src={images[1].fullImageUrl}
                        alt="Content Image 2"
                        style={{
                            width: '100%',
                            height: 'auto',
                            borderRadius: '10px',
                            marginBottom: '20px',
                        }}
                    />
                )}
                <Typography variant="body1" style={{ marginBottom: '20px', lineHeight: 1.6 }}>
                    {lastParagraph}
                </Typography>
                {(images.length === 2 || images.length === 3) && (
                    <img
                        src={images[images.length - 1].fullImageUrl}
                        alt={`Content Image ${images.length}`}
                        style={{
                            width: '100%',
                            height: 'auto',
                            borderRadius: '10px',
                            marginBottom: '20px',
                        }}
                    />
                )}
            </>
        );
    };
    
    const ArticleDetailPage = () => {
        const { id } = useParams();
        const [article, setArticle] = useState(null);
        const [images, setImages] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState(null);
        const [comments, setComments] = useState([]);
        const [newComment, setNewComment] = useState('');
        const [userId, setUserId] = useState(null);
        const [userNames, setUserNames] = useState({});
      const navigate = useNavigate();
        // Hàm lấy thông tin bài viết
        // const fetchArticle = async () => {
        //     try {
        //         const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/articles/getById/${id}`);
                
            
        //           setArticle(response.data);
        //     } catch (err) {
        //         if (error.response || error.response.status === 404||error.response.status === 400) {
        //             navigate("/404"); // Chuyển hướng đến trang 404 nếu API trả về lỗi 404
        //           } else {
        //             setError("Error fetching articles");
        //           }
                 
        //     }
        // };
        const fetchArticle = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/articles/getById/${id}`);
                setArticle(response.data); // Lưu dữ liệu bài viết vào state
            } catch (err) {
                // Kiểm tra lỗi trả về từ API
                if (err.response && (err.response.status === 404 || err.response.status === 400)) {
                    navigate("/404"); // Chuyển hướng đến trang 404 nếu lỗi là 404 hoặc 400
                } else {
                    setError("Error fetching articles"); // Xử lý lỗi khác
                }
            } finally {
                setLoading(false); // Đảm bảo dừng trạng thái tải trong mọi trường hợp
            }
        };
    
        // Hàm lấy danh sách hình ảnh bài viết
        const fetchImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/image/getImagesByArticleId/${id}`);
                const imagesData = response.data.map((image) => ({
                    ...image,
                    fullImageUrl: `${process.env.REACT_APP_API_BASE_URL}${image.url}`,
                }));
                setImages(imagesData);
            } catch (err) {
                setError('Không thể tải hình ảnh.');
            }
        };
    

        // Hàm lấy thông tin tên người dùng
    const fetchUserName = async (userId) => {
        if (userNames[userId]) return; // Nếu đã có thông tin, không cần gọi API

        try {
            const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/users/getById/${userId}`);
            setUserNames((prev) => ({ ...prev, [userId]: response.data.name }));
        } catch {
            setUserNames((prev) => ({ ...prev, [userId]: 'Ẩn danh' })); // Tên mặc định nếu lỗi
        }
    };
        // Hàm lấy bình luận cho bài viết
        const fetchComments = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/comments/article/${id}`);
                const commentList = response.data;
    
                // Gọi API để lấy tên cho từng userId trong danh sách bình luận
                commentList.forEach((comment) => fetchUserName(comment.userId));
    
                setComments(commentList);
            } catch (err) {
                setError('Không thể tải bình luận.');
            }
        };
      
       // Hàm lấy thông tin người dùng từ token
const getUserIdFromToken = () => {
    const token = localStorage.getItem("authToken");
    if (token) {
        const decodedToken = jwtDecode(token);
        const userIdFromToken = decodedToken.UserId;
        console.log(userIdFromToken); 
        console.log(decodedToken);// Lấy userId từ token

        // Gửi yêu cầu API để lấy thông tin người dùng dựa trên userId
        axios
            .get(`${process.env.REACT_APP_API_BASE_URL}/accounts/getById/${decodedToken.UserId}`)
            .then((accountResponse) => {
                const accountData = accountResponse.data;
                setUserId(accountData.userId); // Lưu userId vào state
            })
            .catch((err) => {
                fetchArticle();
            });
    } else {
        fetchArticle();
       
    }
};

    
    
        // Gọi API khi component được render
        useEffect(() => {
            setLoading(true);
            setError(null);
            fetchArticle();
            fetchImages();
            fetchComments();
            getUserIdFromToken(); // Lấy thông tin người dùng từ token
            setLoading(false);
        }, [id]);
    
        // Hiển thị trạng thái đang tải
        if (loading) {
            return (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                    <CircularProgress />
                </div>
            );
        }
    
        // Hiển thị lỗi nếu có
        if (error) {
            return <div style={{ textAlign: 'center', color: 'red' }}>{error}</div>;
        }
    
        // Kiểm tra bài viết có tồn tại không
        if (!article) {
            return (
                <div style={{ textAlign: 'center', color: 'gray' }}>
                    <Typography variant="h6">Bài viết không tồn tại.</Typography>
                </div>
            );
        }
    
        return (
            <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
                <Card>
                    <CardContent sx={{ textAlign: 'justify' }}>
                        <Typography variant="h4" style={{ fontWeight: 'bold', marginBottom: '20px', textAlign: 'center' }}>
                            {article.title}
                        </Typography>
                        {renderContentWithImages(article.content, images)}
                    </CardContent>
                </Card>
                <ArticleRelatedPage articleId={id} />
                <CommentSection articleId={id} />
                
            </div>
        );
    };
    
    export default ArticleDetailPage;
