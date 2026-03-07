from django.urls import path
from . import views

urlpatterns = [
    path('', views.landing_page, name='landing'),
    
    # Student Routes
    path('login/', views.student_login, name='student_login'),
    path('register/', views.student_register, name='student_register'),
    path('student/', views.student_dashboard, name='student_dashboard'),
    path('student/join/', views.student_join_class, name='student_join_class'),
    path('student/classes/<int:class_id>/', views.student_class_detail, name='student_class_detail'),
    path('student/register-face/', views.student_register_face, name='student_register_face'),
    path('student/attendance/', views.student_attendance, name='student_attendance'),
    path('student/activities/', views.student_activities, name='student_activities'),
    path('student/activities/<int:activity_id>/', views.student_take_activity, name='student_take_activity'),
    path('student/presentation/', views.student_presentation, name='student_presentation'),
    
    # Teacher Routes
    path('admin/login/', views.teacher_login, name='teacher_login'),
    path('admin/register/', views.teacher_register, name='teacher_register'),
    path('admin/', views.teacher_dashboard, name='teacher_dashboard'),
    path('admin/attendance/', views.teacher_attendance, name='teacher_attendance'),
    path('admin/classes/create/', views.teacher_create_class, name='teacher_create_class'),
    path('admin/classes/<int:class_id>/', views.teacher_class_detail, name='teacher_class_detail'),
    path('admin/activities/create/', views.teacher_create_activity, name='teacher_create_activity'),
    path('admin/activities/generate-ai/', views.teacher_generate_activity_ai, name='teacher_generate_activity_ai'),
    path('admin/presentation/', views.teacher_presentation, name='teacher_presentation'),
]
