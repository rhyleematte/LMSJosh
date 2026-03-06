from django.urls import path
from . import views

urlpatterns = [
    path('', views.landing_page, name='landing'),
    
    # Student Routes
    path('login/', views.student_login, name='student_login'),
    path('register/', views.student_register, name='student_register'),
    path('student/', views.student_dashboard, name='student_dashboard'),
    path('student/register-face/', views.student_register_face, name='student_register_face'),
    path('student/attendance/', views.student_attendance, name='student_attendance'),
    
    # Teacher Routes
    path('admin/login/', views.teacher_login, name='teacher_login'),
    path('admin/register/', views.teacher_register, name='teacher_register'),
    path('admin/', views.teacher_dashboard, name='teacher_dashboard'),
    path('admin/attendance/', views.teacher_attendance, name='teacher_attendance'),
    path('admin/activities/create/', views.teacher_create_activity, name='teacher_create_activity'),
]
