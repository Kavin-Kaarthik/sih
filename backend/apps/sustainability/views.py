from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Activity
from .serializers import ActivitySerializer


class ActivityViewSet(viewsets.ModelViewSet):
    queryset = Activity.objects.all().order_by('-created_at')
    serializer_class = ActivitySerializer

    @action(detail=False, methods=['post'], url_path='log')
    def log_activity(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        activity = serializer.save()
        # Simple carbon footprint mock: flight=0.2 kg/km, train=0.04, walk=0
        factors = { 'flight': 0.2, 'train': 0.04, 'car': 0.12 }
        factor = factors.get(activity.type.lower(), 0.06)
        footprint = round(activity.distance_km * factor, 2)
        suggestions = [
            "Prefer trains over flights for medium distances",
            "Choose walking or cycling for short trips",
            "Offset emissions by supporting local green projects"
        ]
        return Response({
            "activity": ActivitySerializer(activity).data,
            "carbon_kg": footprint,
            "suggestions": suggestions
        })

