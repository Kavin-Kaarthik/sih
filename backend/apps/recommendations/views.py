from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Preference, Recommendation
from .serializers import PreferenceSerializer, RecommendationSerializer
from rest_framework.decorators import action


class PreferenceViewSet(viewsets.ModelViewSet):
    queryset = Preference.objects.all()
    serializer_class = PreferenceSerializer


class RecommendationViewSet(viewsets.ModelViewSet):
    queryset = Recommendation.objects.all()
    serializer_class = RecommendationSerializer

    @action(detail=False, methods=['get'])
    def personalized(self, request):
        user_id = request.query_params.get('user_id')
        recs = Recommendation.objects.filter(user_id=user_id)[:10]
        data = RecommendationSerializer(recs, many=True).data
        return Response({"results": data})

    @action(detail=False, methods=['post'], url_path='plan-itinerary')
    def plan_itinerary(self, request):
        prefs = request.data or {}
        days = int(prefs.get('days', 2))
        itinerary = []
        for d in range(1, days + 1):
            itinerary.append({
                "day": d,
                "morning": "City walking tour",
                "afternoon": "Museum visit",
                "evening": "Local food market"
            })
        return Response({"itinerary": itinerary})

