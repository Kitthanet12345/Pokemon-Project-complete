"use client";
import React from "react";
import { Container, Typography, Card, CardContent, Grid, Button, Box, Avatar } from "@mui/material";
import { Navbar } from "../components/Navbar";

export default function AboutProject() {
  return (
    <>
      <Navbar />
      <Container maxWidth="md">
        <Card sx={{ mt: 2, p: 3, boxShadow: 3, borderRadius: 4 }}>
          <CardContent>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#ef5350', textAlign: 'center', mb: 4 }}>
              About This Project 🧑‍💻
            </Typography>

            {/* ปรับมาใช้สไตล์มาตรฐานของ MUI Grid ที่รองรับทุกเวอร์ชัน */}
            <Grid container spacing={4} alignItems="center">
              {/* ส่วนรูปโปรไฟล์ */}
              <Grid item xs={12} md={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                <Avatar 
                  alt="Developer Profile"
                  src="https://cdn-icons-png.flaticon.com/512/4715/4715329.png" 
                  sx={{ width: 160, height: 160, boxShadow: 3, border: '4px solid #f5f7fa' }}
                />
              </Grid>

              {/* ส่วนรายละเอียดเนื้อหา */}
              <Grid item xs={12} md={8}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: '#2c3e50' }}>
                  ข้อมูลผู้พัฒนา (Developer)
                </Typography>
                <Typography variant="body1" paragraph color="textSecondary" sx={{ lineHeight: 1.8 }}>
                  <b>ชื่อ-นามสกุล:</b> นาย กิตติ์ธเนศ ธนพิริยพนธ์ <br />
                  <b>รหัสนักศึกษา:</b> 673450392-2
                </Typography>

                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, mt: 3, color: '#2c3e50' }}>
                  รายละเอียดโปรเจกต์และสถาบัน
                </Typography>
                <Typography variant="body1" paragraph color="textSecondary" sx={{ lineHeight: 1.8 }}>
                  <b>รายวิชา:</b> Front-end Web Programming<br />
                  <b>หลักสูตร:</b> วิทยาการคอมพิวเตอร์และสารสนเทศ สาขาวิทยาการคอมพิวเตอร์และสารสนเทศ  <br />
                  <b>คณะ/มหาวิทยาลัย:</b> 	คณะสหวิทยาการ มหาวิทยาลัยขอนเเก่น
                </Typography>

                <Box sx={{ mt: 4 }}>
                  <Button 
                    variant="contained" 
                    href="https://github.com" 
                    target="_blank"
                    sx={{ 
                      backgroundColor: '#24292e', 
                      color: '#fff', 
                      fontWeight: 'bold',
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      '&:hover': { backgroundColor: '#1a1e22' } 
                    }}
                  >
                    📁 Source Code on GitHub
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}