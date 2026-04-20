from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Quiz, Question, Answer, Submission
from .serializers import QuizSerializer, QuestionSerializer, AnswerSerializer, SubmissionSerializer


class QuizViewSet(viewsets.ModelViewSet):
    queryset = Quiz.objects.all()
    serializer_class = QuizSerializer

    @action(detail=True, methods=['post'], url_path='submit')
    def submit(self, request, pk=None):
        quiz = self.get_object()
        answers = request.data.get('answers', {})  # {question_id: answer_id}
        score = 0
        for q in quiz.questions.all():
            picked = answers.get(str(q.id)) or answers.get(int(q.id))
            if picked:
                try:
                    if q.answers.get(id=picked).is_correct:
                        score += 1
                except Answer.DoesNotExist:
                    pass
        submission = Submission.objects.create(user_id=request.data.get('user_id'), quiz=quiz, score=score)
        return Response({"score": score, "submission": SubmissionSerializer(submission).data})


class QuestionViewSet(viewsets.ModelViewSet):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer


class AnswerViewSet(viewsets.ModelViewSet):
    queryset = Answer.objects.all()
    serializer_class = AnswerSerializer


class SubmissionViewSet(viewsets.ModelViewSet):
    queryset = Submission.objects.all().order_by('-score')
    serializer_class = SubmissionSerializer

    @action(detail=False, methods=['get'], url_path='leaderboard')
    def leaderboard(self, request):
        top = Submission.objects.all().order_by('-score', 'created_at')[:20]
        return Response(SubmissionSerializer(top, many=True).data)

