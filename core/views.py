from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from .models import User, Activity, Submission, Classroom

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
def student_dashboard(request):
    if request.user.role != 'STUDENT':
        return redirect('teacher_dashboard')
        
    context = {
        'enrolled_classes': request.user.enrolled_classes.all().order_by('-created_at')
    }
    return render(request, 'core/student_dashboard.html', context)

@login_required
def student_join_class(request):
    if request.user.role != 'STUDENT':
        return redirect('teacher_dashboard')
        
    if request.method == 'POST':
        join_code = request.POST.get('join_code', '').upper().strip()
        try:
            classroom = Classroom.objects.get(join_code=join_code)
            classroom.students.add(request.user)
            return redirect('student_class_detail', class_id=classroom.id)
        except Classroom.DoesNotExist:
            return render(request, 'core/student_join_class.html', {'error': 'Invalid Join Code.'})
            
    return render(request, 'core/student_join_class.html')

@login_required
def student_class_detail(request, class_id):
    if request.user.role != 'STUDENT':
        return redirect('teacher_dashboard')
        
    classroom = get_object_or_404(Classroom, id=class_id, students=request.user)
    
    activities = classroom.activities.all().order_by('-created_at')
    submissions = {sub.activity_id: sub for sub in request.user.submissions.all()}
    
    for activity in activities:
        activity.student_submission = submissions.get(activity.id)
        
    context = {
        'classroom': classroom,
        'activities': activities
    }
    return render(request, 'core/student_class_detail.html', context)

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
    submissions = {sub.activity_id: sub for sub in request.user.submissions.all()}
    
    # Attach submission to each activity for easier template rendering
    for activity in activities:
        activity.student_submission = submissions.get(activity.id)
    
    context = {
        'activities': activities,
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
    # Inject dynamic options for matching and true-false before rendering
    content = activity.content
    if isinstance(content, list):
        matching_opts = sorted(list(set([str(q.get('correct_answer')) for q in content if q.get('type') == 'matching' and q.get('correct_answer')])))
        for q in content:
            if q.get('type') == 'true-false' and not q.get('options'):
                q['options'] = ['True', 'False']
            elif q.get('type') == 'matching':
                q['options'] = matching_opts
        activity.content = content
        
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
            class_id = request.POST.get('class_id')
            classroom = Classroom.objects.filter(id=class_id).first() if class_id else None
            
            # Using our mocked Activity Model
            Activity.objects.create(
                title=title,
                description=description,
                classroom=classroom,
                created_by=request.user,
                content=content_json
            )
            
            if classroom:
                return redirect('teacher_class_detail', class_id=classroom.id)
            return redirect('teacher_dashboard')
        except Exception as e:
            return render(request, 'core/teacher_create_activity.html', {'error': str(e)})
            
    return render(request, 'core/teacher_create_activity.html')

@login_required
def teacher_generate_activity_ai(request):
    if request.user.role != 'TEACHER':
        from django.http import JsonResponse
        return JsonResponse({'error': 'Unauthorized'}, status=403)
        
    if request.method == 'POST' and request.FILES.get('document'):
        document = request.FILES['document']
        text_content = ""
        
        try:
            # Extract text based on file format
            if document.name.endswith('.csv'):
                import csv
                import io
                decoded_file = document.read().decode('utf-8')
                io_string = io.StringIO(decoded_file)
                reader = csv.DictReader(io_string)
                for row in reader:
                    q_type = row.get('type', 'identification').lower()
                    text = row.get('text', '')
                    ans = row.get('correct_answer', '')
                    opts = row.get('options', '').split('|') if row.get('options') else []
                    
                    if q_type == 'multiple-choice' and not opts:
                        continue # Skip invalid MCQs
                    
                    if q_type == 'true-false' and not opts:
                        opts = ['True', 'False']
                    
                    questions.append({
                        'type': q_type,
                        'text': text,
                        'options': opts if q_type in ['multiple-choice', 'true-false', 'matching'] else [],
                        'correct_answer': int(ans) if q_type == 'multiple-choice' and ans.isdigit() else ans
                    })
                return JsonResponse({'questions': questions})

            elif document.name.endswith('.xml'):
                import xml.etree.ElementTree as ET
                tree = ET.parse(document)
                root = tree.getroot()
                for q_node in root.findall('question'):
                    q_type = q_node.find('type').text.strip().lower() if q_node.find('type') is not None else 'identification'
                    text = q_node.find('text').text.strip() if q_node.find('text') is not None else ''
                    ans = q_node.find('correct_answer').text.strip() if q_node.find('correct_answer') is not None else ''
                    
                    opts = []
                    opts_node = q_node.find('options')
                    if opts_node is not None:
                        for opt_node in opts_node.findall('option'):
                            opts.append(opt_node.text.strip())
                    
                    if q_type == 'true-false' and not opts:
                        opts = ['True', 'False']
                    
                    questions.append({
                        'type': q_type,
                        'text': text,
                        'options': opts,
                        'correct_answer': int(ans) if q_type == 'multiple-choice' and ans.isdigit() else ans
                    })
                return JsonResponse({'questions': questions})

            elif document.name.endswith('.pdf'):
                import PyPDF2
                reader = PyPDF2.PdfReader(document)
                for page in reader.pages:
                    text = page.extract_text()
                    if text:
                        text_content += text + "\n"
            elif document.name.endswith('.docx'):
                import docx
                doc = docx.Document(document)
                for para in doc.paragraphs:
                    if para.text:
                        text_content += para.text + "\n"
                # Also extract from tables
                for table in doc.tables:
                    for row in table.rows:
                        for cell in row.cells:
                            if cell.text:
                                text_content += cell.text + "\n"
            elif document.name.endswith('.txt'):
                text_content = document.read().decode('utf-8')
            else:
                from django.http import JsonResponse
                return JsonResponse({'error': 'Unsupported file format.'}, status=400)
                
            import re
            import json
            from django.http import JsonResponse
            
            questions = []

            # 1. Multiple Choice Regex (Case Insensitive)
            mcq_pattern = re.compile(r'(\d+)\.\s*(.*?)\n\s*[A-Za-z]\.\s*(.*?)\n\s*[A-Za-z]\.\s*(.*?)\n\s*[A-Za-z]\.\s*(.*?)\n\s*[A-Za-z]\.\s*(.*?)\n\s*Answer:\s*([A-Za-z])', re.DOTALL | re.IGNORECASE)
            for match in mcq_pattern.finditer(text_content):
                q_num, q_text, opt_a, opt_b, opt_c, opt_d, answer_letter = match.groups()
                options = [opt_a.strip(), opt_b.strip(), opt_c.strip(), opt_d.strip()]
                correct_idx = ord(answer_letter.upper()) - ord('A')
                
                questions.append({
                    'type': 'multiple-choice',
                    'text': q_text.strip(),
                    'options': options,
                    'correct_answer': correct_idx
                })
                
            # 2. True/False Regex
            tf_pattern = re.compile(r'(\d+)\.\s*([^\n]+)\n\s*Answer:\s*(True|False)', re.IGNORECASE)
            for match in tf_pattern.finditer(text_content):
                q_num, q_text, answer_bool = match.groups()
                questions.append({
                    'type': 'true-false',
                    'text': q_text.strip(),
                    'options': ['True', 'False'],
                    'correct_answer': answer_bool.strip().capitalize()
                })
                
            # 3. Matching Regex
            # Improved to only match number + dash (not dots)
            id_pattern = re.compile(r'\s*(\d+)\s*[–—\-]\s*(.*)')
            answers_section = text_content.split('Answers:')[-1] if 'Answers:' in text_content else text_content
            
            matching_pairs = []
            for match in id_pattern.finditer(answers_section):
                if len(match.group(2)) < 150: # Increased limit slightly for longer answers
                    matching_pairs.append((match.group(1), match.group(2).strip()))
                
            matching_options = list(set([pair[1] for pair in matching_pairs]))
            
            for q_num, answer_text in matching_pairs:
                # Find matching question text in the document
                q_text_match = re.search(fr'{q_num}\.\s*(.*?)\n', text_content)
                if q_text_match:
                    questions.append({
                        'type': 'matching',
                        'text': q_text_match.group(1).strip(),
                        'options': matching_options,
                        'correct_answer': answer_text.strip()
                    })
                    
            # 4. Identification Regex (Fallback)
            ident_pattern = re.compile(r'(?:(\d+)\.\s*)?([^\n:]+?)\s*Answer:\s*(.*?)(?=\n\s*(?:\d+\.|$)|$)', re.DOTALL | re.IGNORECASE)
            for match in ident_pattern.finditer(text_content):
                q_num, q_text, ans_text = match.groups()
                q_text_clean = q_text.strip()
                
                # Deduplication/Exclusion check
                is_duplicate = False
                for q in questions:
                    if q.get('text', '').strip() == q_text_clean:
                        is_duplicate = True
                        break
                
                if not is_duplicate:
                    ans_clean = ans_text.strip().lower()
                    # Skip MCQ/TF/Generic Headers
                    if ans_clean not in ['true', 'false'] and not re.match(r'^[A-D](\.|$)', ans_clean, re.IGNORECASE):
                        if len(q_text_clean) < 1000 and len(q_text_clean) > 5:
                            questions.append({
                                'type': 'identification',
                                'text': q_text_clean,
                                'correct_answer': ans_text.strip().split('\n')[0].strip()
                            })

            if not questions:
                return JsonResponse({'error': 'No questions matching the required format were found in the document.'}, status=400)
                
            return JsonResponse({'questions': questions})
            
        except Exception as e:
            from django.http import JsonResponse
            import traceback
            err_msg = traceback.format_exc()
            print(err_msg)
            return JsonResponse({'error': f"Server execution failed: {str(e)}\n\n{err_msg}"}, status=400)
            
    from django.http import JsonResponse
    return JsonResponse({'error': 'Invalid request.'}, status=400)

@login_required
def teacher_attendance(request):
    return render(request, 'core/teacher_attendance.html')

@login_required
def teacher_create_class(request):
    if request.user.role != 'TEACHER':
        return redirect('student_dashboard')
        
    if request.method == 'POST':
        class_name = request.POST.get('class_name')
        if class_name:
            classroom = Classroom.objects.create(name=class_name, teacher=request.user)
            return redirect('teacher_class_detail', class_id=classroom.id)
            
    return render(request, 'core/teacher_create_class.html')

@login_required
def teacher_class_detail(request, class_id):
    if request.user.role != 'TEACHER':
        return redirect('student_dashboard')
        
    classroom = get_object_or_404(Classroom, id=class_id, teacher=request.user)
    
    context = {
        'classroom': classroom,
        'activities': classroom.activities.all().order_by('-created_at'),
        'students': classroom.students.all()
    }
    return render(request, 'core/teacher_class_detail.html', context)

@login_required
def teacher_presentation(request):
    if request.user.role != 'TEACHER':
        return redirect('student_dashboard')
        
    class_id = request.GET.get('class_id')
    if not class_id:
        return redirect('teacher_dashboard')
        
    classroom = get_object_or_404(Classroom, id=class_id, teacher=request.user)
    return render(request, 'core/teacher_presentation.html', {'classroom': classroom})

@login_required
def student_presentation(request):
    if request.user.role != 'STUDENT':
        return redirect('teacher_dashboard')
        
    class_id = request.GET.get('class_id')
    if not class_id:
        return redirect('student_dashboard')
        
    classroom = get_object_or_404(Classroom, id=class_id, students=request.user)
    return render(request, 'core/student_presentation.html', {'classroom': classroom})
