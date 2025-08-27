import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
} from '@mui/material';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'primary.main',
        color: 'white',
        py: 4,
        mt: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Logo and About */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              TIN TỨC GLOBAL NEWS
            </Typography>
            <Typography variant="body2" sx={{ mt: 2 }}>
              Cập nhật tin tức nhanh chóng, chính xác và đa chiều về các lĩnh vực trong cuộc sống: chính trị, xã hội, thể thao, giải trí, kinh tế, và nhiều hơn nữa.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Liên kết nhanh
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Link href="/home" underline="none" color="inherit" sx={{ display: 'block', mb: 1 }}>
                Trang chủ
              </Link>
              <Link href="/categories" underline="none" color="inherit" sx={{ display: 'block', mb: 1 }}>
                Danh mục
              </Link>
              <Link href="/blogs" underline="none" color="inherit" sx={{ display: 'block', mb: 1 }}>
                Blog
              </Link>
              
            </Box>
          </Grid>

          {/* Contact Information */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Liên hệ
            </Typography>
            <Typography variant="body2" sx={{ mt: 2 }}>
              Email: contact@tintuc247.com
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Điện thoại: (+84) 123 456 789
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Địa chỉ: 123 Đường ABC, Quận XYZ, TP. HCM
            </Typography>
            <Box sx={{ mt: 2 }}>
              <IconButton href="https://www.facebook.com/" target="_blank" sx={{ color: 'white' }}>
                <FaFacebook />
              </IconButton>
              <IconButton href="https://twitter.com" target="_blank" sx={{ color: 'white' }}>
                <FaTwitter />
              </IconButton>
              <IconButton href="https://instagram.com" target="_blank" sx={{ color: 'white' }}>
                <FaInstagram />
              </IconButton>
              <IconButton href="https://youtube.com" target="_blank" sx={{ color: 'white' }}>
                <FaYoutube />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Copyright Section */}
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="body2">
            © 2024 TIN TỨC GLOBAL NEWS. Bản quyền thuộc về nhóm phát triển.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
