from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from .models import User, Activity

def landing_page(request):
    return render(request, 'core/landing.html')

def student_login(request):
    error = None
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        if user is not None and user.role == 'STUDENT':
            login(request, user)
            return redirect('student_dashboard')
        else:
            error = "Invalid credentials or not a student account."
    return render(request, 'core/student_login.html', {'error': error})

def student_register(request):
    error = None
    if request.method == 'POST':
        student_id = request.POST.get('student_id')
        name = request.POST.get('name')
        email = request.POST.get('email')
        password = request.POST.get('password')
        
        if User.objects.filter(username=student_id).exists():
            error = "Student ID already explicitly registered."
        else:
            user = User.objects.create_user(
                username=student_id, 
                email=email, 
                password=password, 
                first_name=name, 
                role='STUDENT',
                student_id=student_id
            )
            login(request, user)
            return redirect('student_dashboard')
            
    return render(request, 'core/student_register.html', {'error': error})

@login_required
def student_dashboard(request):
    if request.user.role != 'STUDENT':
        return redirect('teacher_dashboard')
    return render(request, 'core/student_dashboard.html')

def teacher_login(request):
    error = None
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')
        
        # Django auth uses username by default, we need to map email -> username
        user_obj = User.objects.filter(email=email).first()
        if user_obj:
            user = authenticate(request, username=user_obj.username, password=password)
            if user is not None and user.role == 'TEACHER':
                login(request, user)
                return redirect('teacher_dashboard')
                
        error = "Invalid credentials or not a Teacher account."
    return render(request, 'core/teacher_login.html', {'error': error})

def teacher_register(request):
    error = None
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        password = request.POST.get('password')
        
        if User.objects.filter(email=email).exists():
            error = "Email already registered."
        else:
            # For teachers, username is the email
            user = User.objects.create_user(
                username=email, 
                email=email, 
                password=password, 
                first_name=name, 
                role='TEACHER'
            )
            login(request, user)
            return redirect('teacher_dashboard')
            
    return render(request, 'core/teacher_register.html', {'error': error})

@login_required
def teacher_dashboard(request):
    if request.user.role != 'TEACHER':
        return redirect('student_dashboard')
    return render(request, 'core/teacher_dashboard.html')

@login_required
def student_register_face(request):
    if request.method == 'POST':
        import json
        try:
            data = json.loads(request.body)
            descriptor = data.get('descriptor')
            if descriptor:
                request.user.face_descriptor = descriptor
                request.user.save()
                return render(request, 'core/student_register_face.html', {'status': 'success'})
        except:
            return render(request, 'core/student_register_face.html', {'error': 'Failed to save descriptor'})
            
    return render(request, 'core/student_register_face.html')

@login_required
def student_attendance(request):
    # Backend attendance verification logic will go here
    return render(request, 'core/student_attendance.html')

@login_required
def student_activities(request):
    if request.user.role != 'STUDENT':
        return redirect('teacher_dashboard')
        
    activities = Activity.objects.all().order_by('-created_at')
    # Fetch which ones the student has already submitted
    submissions = {sub.activity_id: sub for sub in request.user.submissions.all()}
    
    context = {
        'activities': activities,
        'submissions': submissions
    }
    return render(request, 'core/student_activities.html', context)

@login_required
def student_take_activity(request, activity_id):
    if request.user.role != 'STUDENT':
        return redirect('teacher_dashboard')
        
    try:
        activity = Activity.objects.get(id=activity_id)
    except Activity.DoesNotExist:
        return redirect('student_activities')
        
    # Check if already submitted
    if request.user.submissions.filter(activity=activity).exists():
         return redirect('student_activities') # Or show success page
         
    if request.method == 'POST':
        # Auto-grade logic
        score = 0
        total = len(activity.content)
        student_answers = {}
        
        for i, question in enumerate(activity.content):
            ans = request.POST.get(f'question_{i}')
            student_answers[f'question_{i}'] = ans
            
            # Simple exact match for now
            if str(ans).strip().lower() == str(question.get('correct_answer')).strip().lower():
                score += 1
                
        # Calculate percentage (round to integer)
        final_score = int((score / total) * 100) if total > 0 else 0
        
        from .models import Submission
        Submission.objects.create(
            student=request.user,
            activity=activity,
            score=final_score,
            answers=student_answers
        )
        return redirect('student_activities')
        
    return render(request, 'core/student_take_activity.html', {'activity': activity})

@login_required
def teacher_create_activity(request):
    if request.user.role != 'TEACHER':
        return redirect('student_dashboard')
        
    if request.method == 'POST':
        import json
        title = request.POST.get('title')
        description = request.POST.get('description')
        content_str = request.POST.get('content')
        
        try:
            content_json = json.loads(content_str)
            
            # Using our mocked Activity Model
            Activity.objects.create(
                title=title,
                description=description,
                created_by=request.user,
                content=content_json
            )
            return redirect('teacher_dashboard')
        except Exception as e:
            return render(request, 'core/teacher_create_activity.html', {'error': str(e)})
            
    return render(request, 'core/teacher_create_activity.html')

@login_required
def teacher_attendance(request):
    return render(request, 'core/teacher_attendance.html')
