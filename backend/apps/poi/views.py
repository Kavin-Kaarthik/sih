from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import POI
from .serializers import POISerializer
from rest_framework.parsers import MultiPartParser, FormParser
from PIL import Image
import io


class POIViewSet(viewsets.ModelViewSet):
    queryset = POI.objects.all().order_by('id')
    serializer_class = POISerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'category']

    @action(detail=False, methods=['get'], url_path='hidden-gems')
    def hidden_gems(self, request):
        qs = self.get_queryset().filter(category='hidden_gem')
        serializer = self.get_serializer(qs, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['post'], url_path='recognize', parser_classes=[MultiPartParser, FormParser])
    def recognize(self, request):
        file = request.data.get('image')
        if not file:
            return Response({"error": "image file required"}, status=400)
        try:
            Image.open(file)  # validate image
        except Exception:
            return Response({"error": "invalid image"}, status=400)

        # Mock recognition: find closest POI by name token presence
        poi = POI.objects.first()
        result = {
            "landmark": poi.name if poi else "Unknown Landmark",
            "facts": poi.facts.split('\n') if poi and poi.facts else [
                "Founded in the 17th century.",
                "Popular tourist destination.",
            ]
        }
        return Response(result)

